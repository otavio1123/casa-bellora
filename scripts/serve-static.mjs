import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.env.STATIC_ROOT ?? "build/client");
const port = Number(process.env.PORT ?? 4173);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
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

function sendFile(request, response, filePath, statusCode) {
  response.writeHead(statusCode, {
    "Content-Type": contentTypes[extname(filePath)] ?? "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(filePath).pipe(response);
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
