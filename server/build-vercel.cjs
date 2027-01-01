// Use the same esbuild version as the project's TypeScript runner.
const { buildSync } = require(require.resolve("esbuild", {
  paths: [require.resolve("tsx")],
}));
buildSync({
  entryPoints: ["server/realtime.mjs"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "server/vercel-runtime.mjs",
});
