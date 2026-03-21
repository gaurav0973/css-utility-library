import { mkdirSync } from "node:fs";
import { build } from "esbuild";

mkdirSync("dist", { recursive: true });

const shared = {
  entryPoints: ["src/index.js"],
  bundle: true,
  target: ["es2018"],
  legalComments: "none",
};

await build({
  ...shared,
  format: "esm",
  outfile: "dist/chai-ui.esm.js",
  sourcemap: true,
});

await build({
  ...shared,
  format: "iife",
  globalName: "chaiUi",
  outfile: "dist/chai-ui.js",
  sourcemap: true,
  minify: true,
});

console.log("Build complete: dist/chai-ui.esm.js and dist/chai-ui.js");
