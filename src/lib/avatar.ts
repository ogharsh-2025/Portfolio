export const generateAvatar = (seed?: string) =>
  seed || String(Math.floor(Math.random() * 100 + 1));
export const AVATAR_OPTIONS = Array.from({ length: 100 }, (_, i) =>
  String(i + 1),
);

// Small local astronaut avatars keep chat and the game available offline.
export function getAvatarUrl(seed: string) {
  const n = Number.parseInt(seed, 10) || 1;
  const tint = "hsl(" + ((n * 137) % 360) + ",82%,68%)";
  const visor = ["#162a42", "#272045", "#163736", "#3a2733"][Math.abs(n) % 4];
  const eyes =
    n % 3 === 0
      ? '<path d="M22 31q4-6 8 0m6 0q4-6 8 0" stroke="white" fill="none" stroke-width="3"/>'
      : '<ellipse cx="25" cy="30" rx="2.8" ry="4.6" fill="white"/><ellipse cx="40" cy="30" rx="2.8" ry="4.6" fill="white"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path fill="${tint}" d="M8 64q3-20 24-20t24 20"/>
  <g transform="rotate(${n % 2 === 0 ? 8 : -8} 32 32)">
  <circle cx="32" cy="30" r="24" fill="#f6f7fa"/>
  <rect x="4" y="22" width="56" height="17" rx="7" fill="${tint}"/>
  <rect x="10" y="13" width="44" height="34" rx="16" fill="${visor}" stroke="#d3dbed" stroke-width="3"/>
  <path d="M17 24q3-6 10-6" stroke="#ffffff55" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${eyes}<path d="M28 37q4 4 8 0" fill="none" stroke="${tint}" stroke-width="2"/></g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
