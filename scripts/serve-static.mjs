import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const root = resolve(process.env.STATIC_ROOT ?? "build/client");
const port = Number(process.env.PORT ?? 4173);

const headerRules = JSON.parse(readFileSync("vercel.json", "utf8")).headers.map(
  ({ source, headers }) => ({
    pattern: new RegExp(`^${source}$`),
    headers: headers.map(({ key, value }) => [key, value]),
  }),
);

const compressible = new Set([".css", ".html", ".js", ".json", ".svg", ".txt", ".xml"]);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
};

function resolveRequestPath(pathname) {
  const decoded = decodeURIComponent(pathname);
  const normalized = normalize(decoded).replace(/^([/\\])+/, "");
  const candidate = resolve(root, normalized);

  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) {
    return null;
  }

  const candidates = [candidate];
  if (!extname(candidate)) {
    candidates.push(join(candidate, "index.html"));
  }

  return candidates.find((path) => existsSync(path) && statSync(path).isFile()) ?? null;
}

function getHeaders(pathname) {
  return Object.fromEntries(
    headerRules.filter(({ pattern }) => pattern.test(pathname)).flatMap(({ headers }) => headers),
  );
}

function sendFile(request, response, filePath, statusCode) {
  const extension = extname(filePath);
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const useGzip =
    compressible.has(extension) && /\bgzip\b/.test(request.headers["accept-encoding"] ?? "");

  response.writeHead(statusCode, {
    ...getHeaders(pathname),
    "Content-Type": contentTypes[extension] ?? "application/octet-stream",
    ...(useGzip ? { "Content-Encoding": "gzip", Vary: "Accept-Encoding" } : {}),
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  const file = createReadStream(filePath);
  if (useGzip) {
    file.pipe(createGzip()).pipe(response);
    return;
  }
  file.pipe(response);
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
  const requestedFile = resolveRequestPath(url.pathname);

  if (requestedFile) {
    sendFile(request, response, requestedFile, 200);
    return;
  }

  const notFoundFile = join(root, "404.html");
  if (existsSync(notFoundFile)) {
    sendFile(request, response, notFoundFile, 404);
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`Static server: http://127.0.0.1:${port}\n`);
});
