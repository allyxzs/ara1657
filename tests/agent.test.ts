
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compute, DEMO } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
test("known result", () => { const r=compute({population:100000,initial_infected:100,beta:0.3,gamma:0.1,days:160}); assert.equal(r.r0,3); assert.ok(r.peak_infected>5000); assert.ok(r.attack_rate_percent>80); });
test("demo computes", () => { assert.ok(Object.keys(compute(DEMO)).length > 3); });
test("trilingual page: equal i18n keys + selector + localStorage", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});\nlet lang/s); assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en","es","pt"]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  for (const l of ["en","pt","es"]) assert.ok(PAGE.includes(`data-lang="${l}"`));
  assert.ok(PAGE.includes("localStorage"));
});
test("readmes exist and cross-link", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  for (const f of ["README.pt-BR.md","README.es.md"])
    assert.ok(readFileSync(new URL("../"+f, import.meta.url), "utf8").includes("README.md"));
});
