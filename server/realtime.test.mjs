import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { io } from "socket.io-client";
import { attachRealtime } from "./realtime.mjs";
test(
  "two visitors can chat, share a keypress, see cursors and play together",
  { timeout: 12000 },
  async (t) => {
    const http = createServer(),
      server = new Server(http);
    attachRealtime(server);
    http.listen(0, "127.0.0.1");
    await once(http, "listening");
    const connect = () =>
      io("http://127.0.0.1:" + http.address().port, {
        transports: ["websocket"],
      });
    const a = connect(),
      b = connect();
    t.after(() => {
      a.close();
      b.close();
      server.close();
    });
    await Promise.all([once(a, "connect"), once(b, "connect")]);
    const receive = async (socket, event, send) => {
      const promise = once(socket, event);
      send();
      return (await promise)[0];
    };
    const count = await receive(b, "keyboard:count", () =>
      a.emit("keyboard:press", { skill: "python", sequence: 1 }),
    );
    assert.equal(count.count, 1);
    const pos = await receive(a, "cursor-changed", () =>
      b.emit("cursor-change", { pos: { x: 55, y: 300 } }),
    );
    assert.equal(pos.socketId, b.id);
    const msg = await receive(b, "msg-receive", () =>
      a.emit("msg-send", { content: "Hello" }),
    );
    assert.equal(msg.content, "Hello");
    const edit = await receive(b, "msg-update", () =>
      a.emit("msg-edit", { id: msg.id, content: "Hi" }),
    );
    assert.equal(edit.content, "Hi");
    const reaction = await receive(a, "reaction-update", () =>
      b.emit("reaction-toggle", { messageId: msg.id, emoji: "👍" }),
    );
    assert.equal(reaction.reactions[0].sessionIds.length, 1);
    const { room } = await receive(a, "game:joined", () =>
      a.emit("game:join", { mode: "create" }),
    );
    assert.ok(room);
    const snapshot = await receive(a, "game:snap", () =>
      b.emit("game:join", { mode: "join", room }),
    );
    assert.equal(snapshot.p.length, 2);
    await receive(a, "game:snap", () => b.emit("game:ready", { ready: true }));
    const match = await receive(a, "game:snap", () => a.emit("game:start"));
    assert.equal(match.phase, "playing");
    assert.ok(match.z.length > 0);
    const reply = await b
      .timeout(1500)
      .emitWithAck("game:leaderboard", { period: "all" });
    assert.deepEqual(reply.data.entries, []);
  },
);
