import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
export const VERSION = "1.0.0"; export const PORT = 10490;
export interface SimInput { turbidityNTU:number; chlorineDoseMgL:number; pH:number; contactMinutes:number }
const r2=(x:number)=>Math.round(x*100)/100;
export function simulate(input:SimInput) {
  const {turbidityNTU,chlorineDoseMgL,pH,contactMinutes}=input;
  if(!(turbidityNTU>0&&turbidityNTU<=1000)) throw new Error("turbidityNTU must be 0-1000");
  if(!(chlorineDoseMgL>=0&&chlorineDoseMgL<=10)) throw new Error("chlorineDoseMgL must be 0-10");
  if(!(pH>=0&&pH<=14)) throw new Error("pH must be 0-14");
  if(!(contactMinutes>0&&contactMinutes<=1440)) throw new Error("contactMinutes must be 1-1440");
  const phFactor=Math.max(0.5,1-Math.abs(pH-7.2)*0.06);
  const k=(0.030+0.014*chlorineDoseMgL)*phFactor;
  const points=[]; const steps=6;
  for(let i=0;i<=steps;i++){const minute=Math.round(contactMinutes*i/steps);
    points.push({minute,turbidityNTU:r2(turbidityNTU*Math.exp(-k*minute)),chlorineMgL:r2(chlorineDoseMgL*Math.exp(-0.012*minute))});}
  const finalTurbidityNTU=points[steps].turbidityNTU, residualChlorineMgL=points[steps].chlorineMgL;
  return {input,decayPerMinute:Math.round(k*10000)/10000,points,finalTurbidityNTU,residualChlorineMgL,
    withinTarget:finalTurbidityNTU<=5&&residualChlorineMgL>=0.2&&residualChlorineMgL<=2.0};
}
export const demoInput:SimInput={turbidityNTU:42,chlorineDoseMgL:1.8,pH:7.2,contactMinutes:60};
export function graficoSVG():string{
  const d=simulate(demoInput); const mx=Math.max(...d.points.map(p=>p.turbidityNTU));
  const pts=d.points.map((p,i)=>`${60+i*108},${290-(p.turbidityNTU/mx)*210}`).join(" ");
  const labels=d.points.map((p,i)=>`<text x="${42+i*108}" y="325" fill="#9db4bd" font-family="sans-serif" font-size="14">${p.minute}m ${p.turbidityNTU}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 350"><rect width="760" height="350" fill="#071418"/><text x="30" y="42" fill="#eaf4f6" font-family="sans-serif" font-size="22">ARA 1049 — turbidity curve (NTU)</text><polyline points="${pts}" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linejoin="round"/>${labels}</svg>\n`;
}
export const pageHTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1049 — Drinking Water Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 85% -10%,#2dd4bf33,transparent),#070d14;color:#eaf4f6}
.wrap{max-width:1120px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
h1{font-size:clamp(26px,5vw,44px);margin:4px 0}.sub{color:#9db4bd;max-width:640px}
.pills{display:flex;gap:8px;flex-wrap:wrap}button{cursor:pointer;border:1px solid #2dd4bf88;background:#10202c;color:#eaf4f6;border-radius:999px;padding:9px 16px;font-weight:700}
button.on,button.primary{background:#2dd4bf;color:#071018;border-color:transparent}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:18px}
.card{background:rgba(18,32,44,.72);backdrop-filter:blur(10px);border:1px solid #ffffff1c;border-radius:22px;padding:18px;box-shadow:0 18px 40px #0008;min-width:0}
.big{font-size:clamp(34px,6vw,58px);font-weight:900;color:#2dd4bf;line-height:1}
.bar{height:14px;background:#1c2f3e;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#2dd4bf,#ffffff88);border-radius:99px}
.row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin:10px 0}
.dot{width:18px;height:18px;border-radius:50%;display:inline-block;vertical-align:-3px;margin-right:8px}
label{display:block;color:#b9ccd3;margin:12px 0 5px}input{width:100%;padding:11px;border-radius:12px;border:1px solid #ffffff2a;background:#0b1822;color:#fff}
pre{white-space:pre-wrap;word-break:break-word;background:#08131c;border-radius:14px;padding:14px;max-height:340px;overflow:auto}
.mut{color:#9db4bd}.tag{border:1px solid #2dd4bf77;color:#2dd4bf;border-radius:999px;padding:3px 10px;font-size:13px}
@media(max-width:560px){.wrap{padding:14px}.card{padding:14px}}
</style></head><body><div class="wrap">
<header><div><span class="tag">ARA 1049 · 127.0.0.1:10490</span><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="pills" aria-label="language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<section class="card" style="margin-top:18px"><h2 data-i18n="hero"></h2><div id="hero"></div></section>
<div class="grid"><section class="card"><h2 data-i18n="try_"></h2><label data-i18n="turbidity"></label><input id="in-turbidity" type="number" step="any" value="42"><label data-i18n="dose"></label><input id="in-dose" type="number" step="any" value="1.8"><label data-i18n="ph"></label><input id="in-ph" type="number" step="any" value="7.2"><label data-i18n="minutes"></label><input id="in-minutes" type="number" step="any" value="60"><p><button class="primary" id="run" data-i18n="run"></button> <button id="demoBtn" data-i18n="demo"></button></p><p class="mut" data-i18n="note"></p></section>
<section class="card"><h2 data-i18n="result"></h2><div id="summary" class="big">—</div><pre id="out"></pre></section></div>
<footer class="mut" style="margin:20px 0" data-i18n="footer"></footer></div>
<script>
const I18N={"en": {"title": "Drinking Water Lab", "subtitle": "Analytical bench: simulate turbidity removal and chlorine residual over contact time.", "hero": "Treatment curve — turbidity (NTU)", "try_": "Simulate a run", "run": "Simulate", "demo": "Load demo", "result": "Result", "note": "Target bands: final turbidity ≤ 5 NTU, residual chlorine 0.2–2.0 mg/L.", "footer": "Local & private. Simplified model — not a potability certificate.", "turbidity": "Raw turbidity (NTU)", "dose": "Chlorine dose (mg/L)", "ph": "pH", "minutes": "Contact time (min)", "final": "final turbidity", "residual": "residual chlorine", "ok": "within target bands", "warn": "outside target bands"}, "pt": {"title": "Laboratório de Água Potável", "subtitle": "Bancada analítica: simule remoção de turbidez e cloro residual ao longo do contato.", "hero": "Curva de tratamento — turbidez (NTU)", "try_": "Simular uma corrida", "run": "Simular", "demo": "Carregar demo", "result": "Resultado", "note": "Faixas-alvo: turbidez final ≤ 5 NTU, cloro residual 0,2–2,0 mg/L.", "footer": "Local e privado. Modelo simplificado — não é certificado de potabilidade.", "turbidity": "Turbidez bruta (NTU)", "dose": "Dose de cloro (mg/L)", "ph": "pH", "minutes": "Tempo de contato (min)", "final": "turbidez final", "residual": "cloro residual", "ok": "dentro das faixas-alvo", "warn": "fora das faixas-alvo"}, "es": {"title": "Laboratorio de Agua Potable", "subtitle": "Banco analítico: simule la remoción de turbidez y el cloro residual durante el contacto.", "hero": "Curva de tratamiento — turbidez (NTU)", "try_": "Simular una corrida", "run": "Simular", "demo": "Cargar demo", "result": "Resultado", "note": "Bandas objetivo: turbidez final ≤ 5 NTU, cloro residual 0,2–2,0 mg/L.", "footer": "Local y privado. Modelo simplificado: no es un certificado de potabilidad.", "turbidity": "Turbidez cruda (NTU)", "dose": "Dosis de cloro (mg/L)", "ph": "pH", "minutes": "Tiempo de contacto (min)", "final": "turbidez final", "residual": "cloro residual", "ok": "dentro de las bandas objetivo", "warn": "fuera de las bandas objetivo"}};
let lang=localStorage.getItem("ara1049-lang")||"en"; if(!I18N[lang])lang="en";
let last=null;
function t(k){return I18N[lang][k]||k}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;localStorage.setItem("ara1049-lang",lang);
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(last)render(last);}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;apply();});
function render(d){if(d.error){document.getElementById("out").textContent=d.error;return;}
 document.getElementById("summary").textContent=d.finalTurbidityNTU.toFixed(2)+" NTU";
 const mx=Math.max(...d.points.map(p=>p.turbidityNTU),1);
 const pts=d.points.map((p,i)=> (40+i*(920/Math.max(1,d.points.length-1)))+","+(240-(p.turbidityNTU/mx)*200)).join(" ");
 document.getElementById("hero").innerHTML='<svg viewBox="0 0 1000 280" style="width:100%"><polyline points="'+pts+'" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linejoin="round"/>'+d.points.map((p,i)=>'<circle cx="'+(40+i*(920/Math.max(1,d.points.length-1)))+'" cy="'+(240-(p.turbidityNTU/mx)*200)+'" r="7" fill="#2dd4bf"/><text x="'+(25+i*(920/Math.max(1,d.points.length-1)))+'" y="272" fill="#9db4bd" font-size="15">'+p.minute+'m · '+p.turbidityNTU.toFixed(1)+'</text>').join("")+'</svg><p>'+t("final")+": <b>"+d.finalTurbidityNTU.toFixed(2)+" NTU</b> · "+t("residual")+": <b>"+d.residualChlorineMgL.toFixed(2)+" mg/L</b> · "+(d.withinTarget?t("ok"):t("warn"))+"</p>";
 document.getElementById("out").textContent=JSON.stringify(d,null,2);}
async function loadDemo(){const r=await fetch("/api/demo");last=await r.json();render(last);}
document.getElementById("demoBtn").onclick=loadDemo;
document.getElementById("run").onclick=async()=>{try{const body=({turbidityNTU:+document.getElementById("in-turbidity").value,chlorineDoseMgL:+document.getElementById("in-dose").value,pH:+document.getElementById("in-ph").value,contactMinutes:+document.getElementById("in-minutes").value});const r=await fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});last=await r.json();render(last);}catch(e){document.getElementById("out").textContent=String(e);}};
apply();loadDemo();
</script></body></html>`;
function serve(){createServer((req,res)=>{const url=req.url||"/";
  const json=(v:unknown,code=200)=>{res.writeHead(code,{"Content-Type":"application/json"});res.end(JSON.stringify(v));};
  if(url==="/api/health")return json({ok:true,agente:"ara1049",porta:PORT});
  if(url==="/api/demo")return json(simulate(demoInput));
  if((url==="/api/simulate"||url==="/api/simular")&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{json(simulate(JSON.parse(b)));}catch(e){json({error:String(e)},400);}});return;}
  res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(pageHTML);
}).listen(PORT,"127.0.0.1",()=>console.log("ARA 1049 at http://127.0.0.1:"+PORT));}
const args=process.argv.slice(2).filter((a,i,arr)=>a!=="--lang"&&arr[i-1]!=="--lang");
const cmd=args[0]||"demo";
if(import.meta.url===`file://${process.argv[1]}`){
  if(cmd==="--version"||cmd==="version")console.log("ara1049",VERSION);
  else if(cmd==="demo")console.log(JSON.stringify(simulate(demoInput),null,2));
  else if(cmd==="simular"||cmd==="simulate"){if(!args[1]){console.error("usage: simular exemplo/entrada.json");process.exit(2);}console.log(JSON.stringify(simulate(JSON.parse(readFileSync(args[1],"utf8"))),null,2));}
  else if(cmd==="grafico"){if(args[1]){writeFileSync(args[1],graficoSVG());console.log("wrote",args[1]);}else process.stdout.write(graficoSVG());}
  else if(cmd==="serve")serve();
  else{console.error("usage: demo | simular <file> | grafico [path] | serve | --version [--lang en|pt|es]");process.exit(2);}
}
