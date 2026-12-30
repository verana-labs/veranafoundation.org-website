// Next 15 crashes on Google Fonts URLs without a file extension, fixed in Next 16.4.3 (vercel/next.js#99132).
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const MARKER = "patched by scripts/patch-next-font.mjs";

const BROKEN =
  "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const FIXED = `const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)?.[1] ?? fontExtFromBytes(fontFileBuffer); // ${MARKER}`;

const HELPER = `
function fontExtFromBytes(buf) {
    const magic = buf.subarray(0, 4).toString("latin1");
    if (magic === "wOF2") return "woff2";
    if (magic === "wOFF") return "woff";
    if (magic === "OTTO") return "otf";
    if (magic === "\\u0000\\u0001\\u0000\\u0000" || magic === "true") return "ttf";
    return "woff2";
}
`;

const file = require.resolve(
  "next/dist/compiled/@next/font/dist/google/loader.js",
);
const source = readFileSync(file, "utf8");

if (source.includes(MARKER)) {
  process.exit(0);
}
if (!source.includes(BROKEN)) {
  console.warn(
    "patch-next-font: the next/font loader no longer has the line this script fixes; " +
      "if Next is 16.4.3 or later, delete scripts/patch-next-font.mjs and the prebuild entry.",
  );
  process.exit(0);
}

writeFileSync(file, source.replace(BROKEN, FIXED) + HELPER);
console.log("patch-next-font: patched next/font loader for extensionless Google Fonts URLs");
