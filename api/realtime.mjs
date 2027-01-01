import { createServer } from "node:http";
import { Server } from "socket.io";
import { attachRealtime } from "../server/vercel-runtime.mjs";

const server = createServer((_req, res) => res.writeHead(404).end());
// The function router may pass through the public prefix or strip it.
server.on("upgrade", (req) => {
  req.url = "/socket.io/" + new URL(req.url, "http://localhost").search;
});
const io = new Server(server, {
  transports: ["websocket"],
  maxHttpBufferSize: 16384,
  allowRequest(req, done) {
    try {
      const origin = req.headers.origin;
      const host = req.headers["x-forwarded-host"] || req.headers.host;
      done(null, !origin || new URL(origin).host === host);
    } catch {
      done(null, false);
    }
  },
});
attachRealtime(io);
export default server;
