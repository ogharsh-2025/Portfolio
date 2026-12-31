import { randomUUID, randomInt } from "node:crypto";
import { SKILLS } from "../src/data/constants.ts";
import { createGame } from "./game.mjs";

const now = () => new Date().toISOString();
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const colors = ["#3b82f6", "#e46b3b", "#0ba582", "#9b68de", "#e54d88"];
export function attachRealtime(io) {
  const counts = Object.fromEntries(Object.keys(SKILLS).map((k) => [k, 0]));
  const sessions = new Map(),
    visitors = new Map(),
    messages = [],
    reactions = new Map();
  let sequence = 0;
  const announce = () => io.emit("users-updated", [...visitors.values()]);
  const game = createGame(io);
  io.on("connection", (socket) => {
    const { deviceType, sessionId } = socket.handshake.auth ?? {};
    // Private reconnect tokens are distinct from identifiers visible to other visitors.
    const token = sessions.has(sessionId) ? sessionId : randomUUID();
    const user = {
      id: randomUUID(),
      createdAt: now(),
      avatar: String(randomInt(1, 101)),
      name: "Guest " + randomInt(100, 1000),
      color: colors[randomInt(colors.length)],
      ...sessions.get(token),
      deviceType: ["mobile", "tablet", "desktop"].includes(deviceType)
        ? deviceType
        : "desktop",
      flag: "",
      location: "Online",
      lastSeen: now(),
      socketId: socket.id,
      isOnline: true,
    };
    sessions.set(token, user);
    if (sessions.size > 1000) sessions.delete(sessions.keys().next().value);
    visitors.set(socket.id, user);
    socket.emit("session", { sessionId: token });
    announce();
    const limits = new Map();
    function limited(key, max, ms = 1000) {
      const time = Date.now();
      let state = limits.get(key);
      if (!state || time >= state.end) {
        state = { end: time + ms, count: 0 };
        limits.set(key, state);
      }
      return ++state.count > max;
    }
    socket.use(([event], next) => {
      if (!limited("total", 120)) next();
    });
    socket.on("update-user", (data) => {
      if (limited("profile", 3)) return;
      const name = clean(data?.username, 26);
      if (name) user.name = name;
      if (/^#[a-f0-9]{6}$/i.test(clean(data?.color, 8)))
        user.color = data.color.trim();
      if (/^(?:[1-9]\d?|100)$/.test(String(data?.avatar)))
        user.avatar = String(data.avatar);
      announce();
    });
    socket.on("cursor-change", (data) => {
      const { x, y } = data?.pos ?? {};
      if (Number.isFinite(x) && Number.isFinite(y) && !limited("cursor", 15))
        socket.broadcast.volatile.emit("cursor-changed", {
          socketId: socket.id,
          pos: { x, y },
        });
    });
    socket.on("typing-send", () => {
      if (!limited("type", 2))
        socket.broadcast.emit("typing-receive", {
          username: user.name,
          socketId: socket.id,
          isTyping: true,
        });
    });
    socket.on("confetti-send", (data) => {
      if (
        limited("confetti", 2) ||
        ![data?.x, data?.y, data?.intensity].every(Number.isFinite)
      )
        return;
      socket.broadcast.emit("confetti-receive", {
        id: randomUUID(),
        emoji: clean(data.emoji, 10),
        x: data.x,
        y: data.y,
        intensity: Math.max(0, Math.min(1, data.intensity)),
      });
    });
    socket.on("keyboard:sync", () => socket.emit("keyboard:counts", counts));
    socket.on("keyboard:press", (data) => {
      const key = data?.skill;
      if (
        typeof key === "string" &&
        Object.hasOwn(counts, key) &&
        !limited("keys", 32)
      )
        io.emit("keyboard:count", { skill: key, count: ++counts[key] });
    });
    socket.on("msgs-fetch-init", () => {
      socket.emit("msgs-receive-init", messages.slice(-50));
      socket.emit("reactions-init", Object.fromEntries(reactions));
    });
    socket.on("msgs-fetch-history", (data) => {
      const prior = messages.filter((m) => Number(m.id) < Number(data?.before));
      socket.emit("msgs-receive-history", {
        messages: prior.slice(-50),
        hasMore: prior.length > 50,
        reactions: Object.fromEntries(reactions),
      });
    });
    socket.on("msg-send", (data) => {
      if (limited("chat", 6, 10000))
        return socket.emit("warning", {
          message: "msg-send limit reached. Please wait ten seconds.",
        });
      const content = clean(data?.content, 1500);
      if (!content) return;
      const parent = messages.find((m) => m.id === data.replyTo);
      const message = {
        id: String(++sequence),
        sessionId: user.id,
        username: user.name,
        avatar: user.avatar,
        color: user.color,
        flag: "",
        country: "",
        content,
        createdAt: now(),
        replyTo: parent && {
          id: parent.id,
          username: parent.username,
          content: parent.content,
        },
      };
      messages.push(message);
      if (messages.length > 200) reactions.delete(messages.shift().id);
      io.emit("msg-receive", message);
    });
    socket.on("msg-edit", (data) => {
      const msg = messages.find(
        (m) => m.id === data?.id && m.sessionId === user.id,
      );
      const content = clean(data?.content, 1500);
      if (
        !msg ||
        !content ||
        Date.now() - Date.parse(msg.createdAt) > 300000 ||
        limited("edit", 4)
      )
        return;
      msg.content = content;
      msg.editedAt = now();
      io.emit("msg-update", { id: msg.id, content, editedAt: msg.editedAt });
    });
    socket.on("reaction-toggle", (data) => {
      const messageId = data?.messageId,
        emoji = clean(data?.emoji, 12);
      if (
        !emoji ||
        !messages.some((m) => m.id === messageId) ||
        limited("reaction", 6)
      )
        return;
      const list = reactions.get(messageId) ?? [];
      let group = list.find((g) => g.emoji === emoji);
      if (!group) {
        if (list.length >= 14) return;
        group = { emoji, sessionIds: [], names: [] };
        list.push(group);
      }
      const i = group.sessionIds.indexOf(user.id);
      if (i >= 0) {
        group.sessionIds.splice(i, 1);
        group.names.splice(i, 1);
      } else {
        group.sessionIds.push(user.id);
        group.names.push(user.name);
      }
      reactions.set(
        messageId,
        list.filter((g) => g.sessionIds.length),
      );
      io.emit("reaction-update", {
        messageId,
        reactions: reactions.get(messageId),
      });
    });
    game(socket, user);
    socket.on("disconnect", () => {
      visitors.delete(socket.id);
      announce();
    });
  });
}
