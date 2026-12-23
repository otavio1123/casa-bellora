import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const edgeCandidates = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);
const edgePath = edgeCandidates.find((candidate) => existsSync(candidate));

if (!edgePath) {
  throw new Error("Microsoft Edge não encontrado. Defina EDGE_PATH.");
}

const width = Number(process.argv[2] ?? 320);
const height = Number(process.argv[3] ?? (width < 600 ? 900 : 1000));
const baseUrl = process.env.AUDIT_URL ?? "http://127.0.0.1:4173";
const outputRoot = process.env.AUDIT_OUTPUT ?? join(tmpdir(), "casa-bellora-visual-audit");
const routes = [
  ["home", "/"],
  ["historia", "/historia"],
  ["cardapio", "/cardapio"],
  ["galeria", "/galeria"],
  ["reservas", "/reservas"],
  ["contato", "/contato"],
  ["politicas", "/politicas"],
  ["404", "/rota-inexistente"],
];
const port = 9300 + Math.floor(Math.random() * 500);
const profile = await mkdtemp(join(tmpdir(), "casa-bellora-edge-"));
const outputDir = join(outputRoot, String(width));

await mkdir(outputDir, { recursive: true });

const edge = spawn(
  edgePath,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-software-rasterizer",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function retry(task, attempts = 120) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      await delay(100);
    }
  }
  throw lastError;
}

class Cdp {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async open() {
    if (this.socket.readyState === WebSocket.OPEN) return;
    await new Promise((resolve, reject) => {
      this.socket.addEventListener("open", resolve, { once: true });
      this.socket.addEventListener("error", reject, { once: true });
    });
    this.socket.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }
      for (const listener of this.listeners.get(message.method) ?? []) listener(message.params);
    });
  }

  send(method, params = {}) {
    const id = this.nextId;
    this.nextId += 1;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  once(method) {
    return new Promise((resolve) => {
      const listener = (params) => {
        this.listeners.set(
          method,
          (this.listeners.get(method) ?? []).filter((item) => item !== listener),
        );
        resolve(params);
      };
      this.listeners.set(method, [...(this.listeners.get(method) ?? []), listener]);
    });
  }

  on(method, listener) {
    this.listeners.set(method, [...(this.listeners.get(method) ?? []), listener]);
  }

  close() {
    this.socket.close();
  }
}

async function evaluate(cdp, expression, awaitPromise = false) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function waitForImages(cdp) {
  await evaluate(
    cdp,
    `(async () => {
      for (const image of document.images) image.loading = "eager";
      const step = Math.max(320, Math.floor(innerHeight * 0.75));
      for (let position = 0; position < document.documentElement.scrollHeight; position += step) {
        scrollTo(0, position);
        await new Promise((resolve) => setTimeout(resolve, 180));
      }
      scrollTo(0, document.documentElement.scrollHeight);
      await Promise.race([
        Promise.all([...document.images].map((image) => {
          if (image.complete) return Promise.resolve();
          return new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          });
        })),
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]);
      await new Promise((resolve) => setTimeout(resolve, 500));
      scrollTo(0, 0);
    })()`,
    true,
  );
}

const metricsBootstrap = `(() => {
  window.__belloraMetrics = { cls: 0, lcp: 0 };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.__belloraMetrics.cls += entry.value;
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entries = list.getEntries();
    window.__belloraMetrics.lcp = entries.at(-1)?.startTime ?? 0;
  }).observe({ type: "largest-contentful-paint", buffered: true });
})();`;

const results = [];

try {
  await retry(async () => {
    const response = await fetch(`http://127.0.0.1:${port}/json/version`);
    if (!response.ok) throw new Error("Edge ainda não iniciou");
  });

  for (const [name, route] of routes) {
    const target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: "PUT",
    }).then((response) => response.json());
    const cdp = new Cdp(target.webSocketDebuggerUrl);
    const errors = [];
    await cdp.open();
    cdp.on("Runtime.exceptionThrown", ({ exceptionDetails }) => {
      errors.push(exceptionDetails.exception?.description ?? exceptionDetails.text);
    });
    cdp.on("Runtime.consoleAPICalled", ({ type, args }) => {
      if (type === "error" || type === "warning") {
        errors.push(args.map((arg) => arg.value ?? arg.description).join(" "));
      }
    });
    await Promise.all([
      cdp.send("Page.enable"),
      cdp.send("Runtime.enable"),
      cdp.send("Network.enable"),
      cdp.send("Log.enable"),
    ]);
    cdp.on("Log.entryAdded", ({ entry }) => {
      if (entry.level === "error" || entry.level === "warning") errors.push(entry.text);
    });
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: 200_000,
      uploadThroughput: 93_750,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 480,
      screenWidth: width,
      screenHeight: height,
    });
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: metricsBootstrap });
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: `${baseUrl}${route}` });
    await loaded;
    await delay(3000);
    const initialMetrics = await evaluate(cdp, "window.__belloraMetrics");
    await waitForImages(cdp);
    const state = await evaluate(
      cdp,
      `({
        title: document.title,
        statusMarker: document.querySelector("h1")?.textContent?.trim() ?? "",
        imageCount: document.images.length,
        brokenImages: [...document.images]
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src),
        overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        placeholders: document.querySelectorAll(".photo-placeholder").length,
        cls: window.__belloraMetrics.cls,
      })`,
    );
    const screenshot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    const screenshotPath = join(outputDir, `${name}.png`);
    await writeFile(screenshotPath, Buffer.from(screenshot.data, "base64"));
    results.push({
      route,
      width,
      height,
      lcpMs: Math.round(initialMetrics.lcp),
      cls: Number(state.cls.toFixed(4)),
      imageCount: state.imageCount,
      brokenImages: state.brokenImages,
      horizontalOverflowPx: state.overflow,
      consoleErrors: [...new Set(errors)],
      screenshot: screenshotPath,
    });
    cdp.close();
  }

  const reportPath = join(outputDir, "report.json");
  await writeFile(reportPath, `${JSON.stringify(results, null, 2)}\n`, "utf8");
  process.stdout.write(`${JSON.stringify({ reportPath, results }, null, 2)}\n`);
} finally {
  edge.kill();
  await new Promise((resolve) => edge.once("exit", resolve));
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
