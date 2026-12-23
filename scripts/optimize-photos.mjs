import { spawn } from "node:child_process";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";

const variantWidths = {
  "F-01": [480, 768, 1122],
  "F-02": [480, 1122],
  "F-03": [480, 768, 1536],
  "F-04": [480, 800],
  "F-05": [480, 960, 1672],
  "F-06": [480, 960],
  "F-07": [480, 1122],
  "F-08": [480, 1122],
  "F-09": [480, 1122],
  "F-10": [480, 1122],
  "F-11": [480, 1122],
  "F-12": [480, 1122],
  "F-13": [480, 1122],
  "F-14": [480, 1122],
  "F-15": [480, 1122],
  "F-16": [480, 960],
  "F-17": [480, 960, 1536],
  "F-18": [480, 960, 1672],
  "F-19": [1200],
  "F-20": [480, 800],
};

const [sourceArgument, outputArgument, ...requestedIds] = process.argv.slice(2);

if (!sourceArgument || !outputArgument) {
  throw new Error("Uso: node scripts/optimize-photos.mjs <originais> <destino> [IDs]");
}

const sourceDirectory = resolve(sourceArgument);
const outputDirectory = resolve(outputArgument);
const edgeCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

async function firstAccessible(paths) {
  for (const path of paths) {
    try {
      await access(path);
      return path;
    } catch {
      continue;
    }
  }

  throw new Error("Microsoft Edge não encontrado para codificar WebP.");
}

async function waitForDebuggingPort(profileDirectory) {
  const portFile = join(profileDirectory, "DevToolsActivePort");

  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const [port] = (await readFile(portFile, "utf8")).trim().split(/\r?\n/);
      return Number(port);
    } catch {
      await new Promise((resolvePromise) => setTimeout(resolvePromise, 100));
    }
  }

  throw new Error("O Edge não abriu a porta de depuração a tempo.");
}

async function waitForPageTarget(port) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) =>
        response.json(),
      );
      const target = targets.find(({ type }) => type === "page");
      if (target) return target.webSocketDebuggerUrl;
    } catch {
      await new Promise((resolvePromise) => setTimeout(resolvePromise, 100));
      continue;
    }

    await new Promise((resolvePromise) => setTimeout(resolvePromise, 100));
  }

  throw new Error("Nenhuma página do Edge ficou disponível para codificação.");
}

class DevToolsClient {
  constructor(url) {
    this.nextId = 1;
    this.pending = new Map();
    this.socket = new WebSocket(url);
  }

  async connect() {
    await new Promise((resolvePromise, rejectPromise) => {
      this.socket.addEventListener("open", resolvePromise, { once: true });
      this.socket.addEventListener("error", rejectPromise, { once: true });
    });

    this.socket.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (!message.id) return;
      const request = this.pending.get(message.id);
      if (!request) return;
      this.pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    });
  }

  send(method, params = {}) {
    const id = this.nextId;
    this.nextId += 1;

    return new Promise((resolvePromise, rejectPromise) => {
      this.pending.set(id, { resolve: resolvePromise, reject: rejectPromise });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.socket.close();
  }
}

function buildEncodingExpression(base64, width, height, quality) {
  return `(async () => {
    const image = new Image();
    image.src = "data:image/png;base64,${base64}";
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = ${width};
    canvas.height = ${height ?? `Math.round(image.naturalHeight * (${width} / image.naturalWidth))`};
    const context = canvas.getContext("2d", { alpha: false });
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return {
      dataUrl: canvas.toDataURL("image/webp", ${quality}),
      width: canvas.width,
      height: canvas.height,
    };
  })()`;
}

async function encodeVariant(client, sourcePath, id, width) {
  const base64 = (await readFile(sourcePath)).toString("base64");
  const quality = id === "F-19" ? 0.88 : width <= 480 ? 0.76 : 0.82;
  const evaluation = await client.send("Runtime.evaluate", {
    expression: buildEncodingExpression(base64, width, id === "F-19" ? 630 : null, quality),
    awaitPromise: true,
    returnByValue: true,
  });

  if (evaluation.exceptionDetails) {
    throw new Error(`Falha ao otimizar ${id}-${width}.`);
  }

  const { dataUrl, height } = evaluation.result.value;
  const destination = join(outputDirectory, `${id}-${width}.webp`);
  await writeFile(destination, Buffer.from(dataUrl.split(",")[1], "base64"));
  return { id, width, height, destination };
}

const edgePath = await firstAccessible(edgeCandidates);
const profileDirectory = await mkdtemp(join(tmpdir(), "casa-bellora-edge-"));
await mkdir(outputDirectory, { recursive: true });

const edge = spawn(
  edgePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--remote-debugging-port=0",
    `--user-data-dir=${profileDirectory}`,
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);

let client;

try {
  const port = await waitForDebuggingPort(profileDirectory);
  client = new DevToolsClient(await waitForPageTarget(port));
  await client.connect();

  const selectedEntries = Object.entries(variantWidths).filter(([id]) =>
    requestedIds.length > 0 ? requestedIds.includes(id) : id !== "F-19",
  );

  if (requestedIds.some((id) => !(id in variantWidths))) {
    throw new Error("Um ou mais IDs solicitados não existem no plano de otimização.");
  }

  for (const [id, widths] of selectedEntries) {
    const sourcePath = join(sourceDirectory, `${id}.png`);
    await access(sourcePath);

    for (const width of widths) {
      const result = await encodeVariant(client, sourcePath, id, width);
      process.stdout.write(`${basename(result.destination)} ${result.width}x${result.height}\n`);
    }
  }
} finally {
  client?.close();
  edge.kill();
  if (edge.exitCode === null) {
    await new Promise((resolvePromise) => edge.once("exit", resolvePromise));
  }
  await rm(profileDirectory, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
