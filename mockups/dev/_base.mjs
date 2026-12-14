/* Igual ao playwright, mas todo contexto novo já abre logado (o login tem teste próprio: login.mjs). */
import { chromium as base } from "playwright";
const logado = () => localStorage.setItem("nj-sessao", JSON.stringify({ id: "bruno", email: "bruno.dados@gmail.com", nome: "Bruno" }));
export const chromium = { ...base, launch: async (o) => { const b = await base.launch(o); const nc = b.newContext.bind(b); b.newContext = async (c) => { const x = await nc(c); await x.addInitScript(logado); return x; }; return b; } };
