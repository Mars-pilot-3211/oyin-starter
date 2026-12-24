// Kichik server: node serve.mjs. Hech narsa o'rnatish kerak emas.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { networkInterfaces } from "node:os";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".glb": "model/gltf-binary",
};
let port = Number(process.env.PORT) || 3211;

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = normalize(join(root, path.endsWith("/") ? path + "index.html" : path));
    const hidden = file.slice(root.length).split(sep).some((name) => name.startsWith(".") || name.includes("~")); // ENV~1: Windows'dagi qisqa nom
    if (!file.startsWith(root) || hidden) throw new Error("yopiq fayl");
    const body = await readFile(file);
    const head = { "Content-Type": types[extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store", "Accept-Ranges": "bytes" };
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || ""); // iPhone ovoz faylini bo'laklab so'raydi
    const from = range ? Number(range[1]) : 0;
    const to = range?.[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    const part = Boolean(range) && from <= to;
    if (part) head["Content-Range"] = `bytes ${from}-${to}/${body.length}`;
    res.writeHead(part ? 206 : 200, head);
    res.end(part ? body.subarray(from, to + 1) : body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Topilmadi");
  }
});
server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  server.listen(++port); // bu raqam band: keyingisini sinaymiz
});
server.on("listening", () => {
  console.log(`\nO'yin tayyor!  Shu kompyuterda:  http://localhost:${port}`);
  const nets = Object.values(networkInterfaces()).flat().filter((net) => net.family === "IPv4" && !net.internal);
  const wifi = nets.filter((net) => net.address.startsWith("192.168.") || net.address.startsWith("10."));
  for (const net of wifi.length ? wifi : nets) console.log(`Telefonda (bitta Wi-Fi):  http://${net.address}:${port}`);
  console.log("To'xtatish: Ctrl+C\n");
});
server.listen(port);
