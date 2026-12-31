import next from "next";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { attachRealtime } from "./server/realtime.mjs";

const dev = process.argv.includes("--dev");
const port = Number(process.env.PORT || 3000);
const hostname =
  process.env.HOST || (process.env.RENDER ? "0.0.0.0" : "127.0.0.1");
const app = next({ dev, hostname, port });
await app.prepare();
const handler = app.getRequestHandler();
const server = createServer((req, res) => handler(req, res));
const upgrade = app.getUpgradeHandler();
server.on("upgrade", (req, socket, head) => {
  if (!req.url?.startsWith("/socket.io/")) upgrade(req, socket, head);
});
const io = new Server(server, {
  maxHttpBufferSize: 16384,
  destroyUpgrade: false,
  allowRequest(req, done) {
    const origin = req.headers.origin;
    try {
      done(null, !origin || new URL(origin).host === req.headers.host);
    } catch {
      done(null, false);
    }
  },
});
attachRealtime(io);
server.listen(port, hostname, () =>
  console.log(
    "Harsh Awasthi portfolio ready at http://" + hostname + ":" + port,
  ),
);
