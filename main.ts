import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const input = readdirSync("/input")[0];
const text = readFileSync("/input/" + input, "utf8");
writeFileSync(
  "/output/" + input.replace(/\.in$/, ".out"),
  text.replace(/[A-Za-z]/g, (letter) =>
    String.fromCharCode(letter.charCodeAt(0) ^ 32)
  )
);
