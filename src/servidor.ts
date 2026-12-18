
import { createServer } from "node:http";
import { compute, DEMO } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 16570;
export function handler(req: any, res: any) {
  const send = (code: number, body: string, type = "application/json") => { res.writeHead(code, {"Content-Type": type}); res.end(body); };
  if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
  if (req.method === "GET" && req.url === "/api/health") return send(200, JSON.stringify({ok:true,agente:"ara1657",porta:PORT}));
  if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(compute(DEMO)));
  if (req.method === "POST" && req.url === "/api/simulate") {
    let body = ""; req.on("data", (c: any) => body += c);
    req.on("end", () => { try { send(200, JSON.stringify(compute(JSON.parse(body || "{}")))); }
      catch (e: any) { send(400, JSON.stringify({error: String(e.message || e)})); } });
    return;
  }
  send(404, JSON.stringify({error:"not found"}));
}
export function serve() { createServer(handler).listen(PORT, "127.0.0.1", () => console.log(`ARA 1657 at http://127.0.0.1:${PORT}`)); }
