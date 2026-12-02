import { build } from "esbuild";
import { copyFile } from "node:fs/promises";

await build({
  entryPoints: ["ui.js"],
  bundle: true,
  minify: true,
  format: "esm",
  target: ["es2022"],
  supported: { "template-literal": false },
  outfile: "assets/ui.js",
  legalComments: "linked",
});

await copyFile(
  "node_modules/@awesome.me/webawesome/LICENSE.md",
  "assets/webawesome-LICENSE.md",
);
