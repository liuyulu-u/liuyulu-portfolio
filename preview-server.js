const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 8080);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

function resolveFile(requestUrl) {
  const requestedPath = decodeURIComponent((requestUrl || "/").split("?")[0]);
  const relativePath = requestedPath === "/" ? "index.html" : requestedPath.replace(/^\/+/, "");
  const filePath = path.resolve(root, relativePath);
  return filePath.startsWith(root + path.sep) ? filePath : null;
}

http
  .createServer((request, response) => {
    const filePath = resolveFile(request.url);
    const method = request.method || "GET";

    if (!filePath) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    if (method !== "GET" && method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end("Method not allowed");
      return;
    }

    fs.stat(filePath, (statError, stats) => {
      if (statError || !stats.isFile()) {
        response.writeHead(statError?.code === "ENOENT" ? 404 : 500);
        response.end(statError?.code === "ENOENT" ? "Not found" : "Server error");
        return;
      }

      const contentType = contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
      const range = request.headers.range;

      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match) {
          response.writeHead(416, { "Content-Range": `bytes */${stats.size}` });
          response.end();
          return;
        }

        const isSuffixRange = !match[1] && Boolean(match[2]);
        const start = isSuffixRange
          ? Math.max(0, stats.size - Number(match[2]))
          : match[1]
            ? Number(match[1])
            : 0;
        const end = isSuffixRange
          ? stats.size - 1
          : match[2]
            ? Math.min(Number(match[2]), stats.size - 1)
            : stats.size - 1;

        if (start > end || start >= stats.size) {
          response.writeHead(416, { "Content-Range": `bytes */${stats.size}` });
          response.end();
          return;
        }

        response.writeHead(206, {
          "Accept-Ranges": "bytes",
          "Content-Type": contentType,
          "Content-Length": end - start + 1,
          "Content-Range": `bytes ${start}-${end}/${stats.size}`,
          "Cache-Control": "no-store",
        });

        if (method === "HEAD") {
          response.end();
          return;
        }

        fs.createReadStream(filePath, { start, end }).pipe(response);
        return;
      }

      response.writeHead(200, {
        "Accept-Ranges": "bytes",
        "Content-Type": contentType,
        "Content-Length": stats.size,
        "Cache-Control": "no-store",
      });

      if (method === "HEAD") {
        response.end();
        return;
      }

      fs.createReadStream(filePath).pipe(response);
    });
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`Preview: http://127.0.0.1:${port}`);
  });
