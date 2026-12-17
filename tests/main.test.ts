import test from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
import {simulate,demoInput,graficoSVG,pageHTML} from "../src/main.ts";
test("demo within target",()=>{const d=simulate(demoInput);assert.equal(d.withinTarget,true);assert.ok(d.finalTurbidityNTU<5);assert.ok(d.residualChlorineMgL>=0.2&&d.residualChlorineMgL<=2);assert.equal(d.points.length,7);});
test("more dose removes more",()=>{assert.ok(simulate({...demoInput,chlorineDoseMgL:3}).finalTurbidityNTU<simulate(demoInput).finalTurbidityNTU);});
test("validation",()=>{assert.throws(()=>simulate({...demoInput,pH:15}));assert.throws(()=>simulate({...demoInput,turbidityNTU:0}));});
test("grafico deterministic",()=>{assert.equal(graficoSVG(),graficoSVG());assert.ok(graficoSVG().includes("turbidity"));});
test("trilingual page and readmes",()=>{for(const s of ['"en":','"pt":','"es":',"data-lang","localStorage","ara1049-lang"])assert.ok(pageHTML.includes(s),s);
 for(const k of ['"title":','"hero":','"residual":','"turbidity":'])assert.equal(pageHTML.split(k).length-1,3,k);
 for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const b=readFileSync(f,"utf8");assert.ok(b.includes("README.pt-BR.md")&&b.includes("README.es.md"),f);}});
