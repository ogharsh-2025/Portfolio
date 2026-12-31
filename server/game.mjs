import { randomBytes, randomUUID } from "node:crypto";
import {
  ARENA,
  TICK_HZ,
  WEAPONS,
  ZOMBIES,
  PLAYER_R,
  MAX_PLAYERS,
  ROOM_RE,
  REVIVE_RANGE,
  REVIVE_TIME,
  BOOM_RADIUS,
  DROP_TTL,
  E_BOOM,
  E_NUKE,
  E_PICKUP,
  E_REVIVE,
  collide,
  castRay,
} from "../src/components/game/protocol.ts";

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const dt = 1 / TICK_HZ;
function reset(p, index) {
  Object.assign(p, {
    x: index * 1.5 - 2,
    z: 1,
    a: 0,
    hp: 100,
    w: 0,
    ammo: -1,
    down: false,
    rev: 0,
    kills: 0,
    ready: false,
    connected: true,
    fire: false,
    cool: 0,
  });
}
function wave(r) {
  r.wave++;
  r.wait = 0;
  for (const p of r.p)
    if (p.down) Object.assign(p, { down: false, hp: 50, rev: 0 });
  const n = Math.min(65, 4 + r.wave * 2 + 2 * (r.p.length - 1));
  for (let i = 0; i < n; i++) {
    const type =
      i === 0 && r.wave % 5 === 0
        ? 4
        : Math.floor(Math.random() * Math.min(r.wave, 4));
    const angle = (2 * Math.PI * (i + Math.random())) / n;
    const z = {
      id: ++r.serial,
      type,
      x: Math.cos(angle) * (ARENA - 2),
      z: Math.sin(angle) * (ARENA - 2),
      ...ZOMBIES[type],
      cool: 0,
    };
    collide(z, z.r);
    r.enemies.push(z);
  }
}
function simulate(r) {
  if (!r.enemies.length) {
    r.wait -= dt;
    if (r.wait <= 0) wave(r);
  }
  r.drops = r.drops.filter((d) => (d.ttl -= dt) > 0);
  for (const [index, p] of r.p.entries()) {
    if (p.down) {
      p.rev = r.p.some((q) => !q.down && distance(q, p) < REVIVE_RANGE)
        ? p.rev + dt / REVIVE_TIME
        : 0;
      if (p.rev >= 1) {
        p.down = false;
        p.hp = 50;
        p.rev = 0;
        r.e.push(E_REVIVE, p.x, p.z, index);
      }
      continue;
    }
    const pick = r.drops.find((d) => distance(d, p) < 1.25);
    if (pick) {
      r.drops.splice(r.drops.indexOf(pick), 1);
      r.e.push(E_PICKUP, p.x, p.z, pick.type);
      if (pick.type === 0) p.hp = Math.min(100, p.hp + 45);
      else if (pick.type === 3) {
        r.e.push(E_NUKE, p.x, p.z, 0);
        for (const z of r.enemies) {
          z.hp = 0;
          z.owner = p;
        }
      } else {
        p.w = pick.type;
        p.ammo = WEAPONS[p.w].ammo;
      }
    }
    p.cool -= dt;
    if (!p.fire || p.cool > 0) continue;
    const gun = WEAPONS[p.w];
    p.cool = gun.cd / 1000;
    for (let i = 0; i < gun.pellets; i++) {
      const a = p.a + (Math.random() - 0.5) * gun.spread;
      const { dist, hit } = castRay(
        p.x,
        p.z,
        a,
        gun.range,
        r.enemies.filter((z) => z.hp > 0),
      );
      r.s.push(index, p.x, p.z, a, dist);
      if (hit) {
        hit.hp -= gun.dmg;
        hit.owner = p;
        r.hits.push({ x: hit.x, z: hit.z, type: hit.type, damage: gun.dmg });
      }
    }
    if (p.ammo > 0 && !--p.ammo) {
      p.w = 0;
      p.ammo = -1;
    }
  }
  for (const z of r.enemies) {
    const target = r.p
      .filter((p) => !p.down)
      .sort((a, b) => distance(a, z) - distance(b, z))[0];
    if (z.hp <= 0 || !target) continue;
    const angle = Math.atan2(target.z - z.z, target.x - z.x);
    const speed = z.speed * dt;
    const old = { x: z.x, z: z.z };
    z.x += Math.cos(angle) * speed;
    z.z += Math.sin(angle) * speed;
    collide(z, z.r);
    if (distance(z, old) < speed * 0.5) {
      z.x -= Math.sin(angle) * speed;
      z.z += Math.cos(angle) * speed;
      collide(z, z.r);
    }
    z.cool -= dt;
    if (distance(target, z) < z.r + PLAYER_R + 0.12 && z.cool <= 0) {
      z.cool = 1;
      if (z.type === 3) {
        z.hp = 0;
        r.e.push(E_BOOM, z.x, z.z, BOOM_RADIUS);
      }
      for (const p of r.p) {
        if (z.type === 3 ? distance(p, z) > BOOM_RADIUS : p !== target)
          continue;
        p.hp = Math.max(0, p.hp - (z.type === 3 ? 25 : z.dmg));
        p.down = p.hp === 0;
      }
    }
  }
  r.enemies = r.enemies.filter((z) => {
    if (z.hp > 0) return true;
    if (z.owner) {
      z.owner.kills++;
      r.score += z.score;
    }
    if (Math.random() < 0.19)
      r.drops.push({
        id: ++r.serial,
        x: z.x,
        z: z.z,
        ttl: DROP_TTL,
        type: Math.floor(Math.random() * 4),
      });
    return false;
  });
  if (!r.enemies.length && r.wait <= 0) r.wait = 4;
}
export function createGame(io) {
  const rooms = new Map(),
    scores = [];
  const updateCount = () =>
    io.emit(
      "game:count",
      [...rooms.values()].reduce((n, r) => n + r.p.length, 0),
    );
  function broadcast(r) {
    io.to(r.room).emit("game:snap", {
      room: r.room,
      phase: r.phase,
      hostId: r.p[0]?.id,
      runId: r.runId,
      wave: r.wave,
      score: r.score,
      best: scores[0]?.wave ?? 0,
      next: Math.ceil(r.wait),
      left: r.enemies.length,
      p: r.p.map(({ profile, fire, cool, ...p }) => p),
      z: r.enemies.flatMap((z) => [
        z.id,
        z.type,
        z.x,
        z.z,
        z.hp / ZOMBIES[z.type].hp,
      ]),
      d: r.drops.flatMap((d) => [d.id, d.type, d.x, d.z]),
      dropTtl: Object.fromEntries(r.drops.map((d) => [d.id, d.ttl])),
      s: r.s,
      e: r.e,
      hits: r.hits,
    });
    r.s = [];
    r.e = [];
    r.hits = [];
  }
  setInterval(() => {
    for (const r of rooms.values()) {
      if (r.phase !== "playing") continue;
      simulate(r);
      if (r.p.every((p) => p.down)) {
        r.phase = "over";
        scores.push({
          id: r.runId,
          wave: r.wave,
          score: r.score,
          endedAt: new Date().toISOString(),
          duration: (Date.now() - r.start) / 1000,
          players: r.p.map((p) => ({
            name: p.name,
            color: p.color,
            kills: p.kills,
            avatar: p.profile.avatar,
            user: p.profile.id,
          })),
        });
        scores.sort((a, b) => b.wave - a.wave || b.score - a.score);
        scores.splice(100);
        io.emit("game:leaderboard-updated");
      }
      broadcast(r);
    }
  }, 1000 / TICK_HZ).unref();
  return (socket, profile) => {
    let r, player;
    socket.on("game:ping", (cb) => {
      if (typeof cb === "function") cb();
    });
    socket.on("game:leaderboard", (opt, cb) => {
      if (typeof cb !== "function") return;
      const entries = scores
        .filter(
          (s) =>
            opt?.period !== "week" ||
            Date.now() - Date.parse(s.endedAt) < 604800000,
        )
        .map((s) => ({
          ...s,
          players: s.players.map(({ user, ...p }) => ({
            ...p,
            me: user === profile.id,
          })),
        }));
      cb({
        data: {
          entries: entries.slice(0, 10),
          personalBest:
            entries.find((s) => s.players.some((p) => p.me)) ?? null,
        },
      });
    });
    socket.on("game:join", (req) => {
      const fail = (error) => socket.emit("game:joined", { room: null, error });
      if (r) return fail("already-joined");
      const code =
        req?.mode === "create" ? randomBytes(4).toString("hex") : req?.room;
      if (typeof code !== "string" || !ROOM_RE.test(code))
        return fail("invalid-room");
      if (req.mode === "create")
        rooms.set(code, {
          room: code,
          phase: "lobby",
          wave: 0,
          score: 0,
          runId: null,
          p: [],
          enemies: [],
          drops: [],
          s: [],
          e: [],
          hits: [],
          wait: 0,
          serial: 0,
        });
      const target = rooms.get(code);
      if (!target) return fail("not-found");
      if (target.phase !== "lobby") return fail("locked");
      if (target.p.length >= MAX_PLAYERS) return fail("full");
      r = target;
      player = {
        id: socket.id,
        name: profile.name,
        color: profile.color,
        profile,
      };
      reset(player, r.p.length);
      r.p.push(player);
      socket.join(code);
      socket.emit("game:joined", { room: code });
      broadcast(r);
      updateCount();
    });
    socket.on("game:ready", (data) => {
      if (r?.phase === "lobby") {
        player.ready = data?.ready === true;
        broadcast(r);
      }
    });
    socket.on("game:start", () => {
      if (
        r?.phase !== "lobby" ||
        r.p[0] !== player ||
        r.p.slice(1).some((p) => !p.ready)
      )
        return;
      Object.assign(r, {
        phase: "playing",
        start: Date.now(),
        runId: randomUUID(),
        wait: 0,
      });
      r.p.forEach(reset);
      wave(r);
      broadcast(r);
    });
    socket.on("game:in", (v) => {
      if (
        r?.phase !== "playing" ||
        player.down ||
        !Array.isArray(v) ||
        v.length !== 6 ||
        v[5] !== r.runId ||
        !v.slice(0, 5).every(Number.isFinite)
      )
        return;
      const [x, z, a, fire, inputSeq] = v;
      if (Math.hypot(player.x - x, player.z - z) < 6) {
        player.x = x;
        player.z = z;
        collide(player, PLAYER_R);
      }
      Object.assign(player, { a, fire: fire === 1, inputSeq });
    });
    socket.on("game:lobby", () => {
      if (r?.phase !== "over" || player !== r.p[0]) return;
      Object.assign(r, {
        phase: "lobby",
        runId: null,
        score: 0,
        wave: 0,
        wait: 0,
        enemies: [],
        drops: [],
      });
      r.p.forEach(reset);
      broadcast(r);
    });
    function leave() {
      if (!r) return;
      socket.leave(r.room);
      r.p = r.p.filter((p) => p !== player);
      if (!r.p.length) rooms.delete(r.room);
      else broadcast(r);
      r = null;
      updateCount();
    }
    socket.on("game:leave", leave);
    socket.on("disconnect", leave);
    updateCount();
  };
}
