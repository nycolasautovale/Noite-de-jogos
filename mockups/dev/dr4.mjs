import { chromium } from "playwright";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const p = await (await b.newContext({ viewport:{width:1400,height:1000}, userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" })).newPage();
await p.goto("https://dribbble.com/shots/27397182-Mobile-Gaming-UI-for-Avatar-Personalization", { waitUntil: "domcontentloaded" }); await p.waitForTimeout(3000);
console.log(await p.title());
console.log(await p.evaluate(() => [...document.querySelectorAll("meta[property^='og:'],meta[name^='twitter:image']")].map(m => (m.getAttribute("property")||m.name)+" "+m.content).join("\n")));
console.log(await p.evaluate(() => [...document.querySelectorAll("img")].map(i=>i.currentSrc||i.src).filter(s=>/cdn.dribbble/.test(s)).slice(0,8).join("\n")));
await p.screenshot({path:"/projects/sandbox/.work/shot1.png"}); await b.close();
