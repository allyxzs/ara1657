
import { readFileSync, writeFileSync } from "node:fs";
import { compute, DEMO } from "./core.ts";
import { CHART } from "./grafico.ts";
import { serve } from "./servidor.ts";
const raw = process.argv.slice(2); const args: string[] = [];
for (let i=0;i<raw.length;i++) { if (raw[i]==="--lang") { i++; continue; } if (raw[i].startsWith("--lang=")) continue; args.push(raw[i]); }
const cmd = args[0] ?? "demo";
if (cmd === "demo") console.log(JSON.stringify(compute(DEMO), null, 2));
else if (cmd === "--version") console.log("ara1657 1.0.0");
else if (cmd === "serve") serve();
else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], CHART); else process.stdout.write(CHART); }
else if (cmd === "simulate") {
  const data = args[1] ? JSON.parse(readFileSync(args[1], "utf8")) : DEMO;
  console.log(JSON.stringify(compute(data), null, 2));
} else { console.error("usage: demo | simulate [file.json] | grafico [out.svg] | serve | --version"); process.exit(2); }
