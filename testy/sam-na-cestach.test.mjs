import { test } from "node:test"; import assert from "node:assert/strict";
import { PROJEKT, SVETY, ULOHY, ulohySveta } from "../src/obsah.mjs";
import { vytvorStav, zacniSvet, aktualniUloha, odpovez, pokrok, uloz, nacti } from "../src/aplikace.mjs";
import { KATEGORIE_RODICU, vyzadujePin, UCET_RODICE } from "../src/rodice.mjs";
import { readFileSync } from "node:fs";
test("3 světy, každý má úlohy",()=>{ assert.equal(SVETY.length,3);
  for(const s of SVETY) assert.ok(ulohySveta(s.id).length>=5,s.id); });
test("každá úloha CZ+SK, max 3 odpovědi, platná správná",()=>{ for(const u of ULOHY){
  assert.ok(u.otazka.cs&&u.otazka.sk&&u.vysvetleni.cs&&u.vysvetleni.sk,u.id);
  assert.ok(u.odpovedi.length>=2&&u.odpovedi.length<=3,u.id);
  assert.ok(u.spravna>=0&&u.spravna<u.odpovedi.length,u.id);
  for(const o of u.odpovedi) assert.ok(o.cs&&o.sk,u.id); }});
test("unikátní id úloh",()=>{ assert.equal(new Set(ULOhyId()).size,ULOhyId().length);
  function ULOhyId(){return ULOHY.map(u=>u.id);} });
test("revize pravdivě NOT_VERIFIED",()=>{ assert.equal(PROJEKT.revize.stav,"NOT_VERIFIED"); });
test("bez časového limitu, klidný režim",()=>{ const s=vytvorStav();
  assert.equal(s.casovyLimit,null); assert.equal(s.klidnyRezim,true); });
test("průchod světem a pokrok",()=>{ let s=zacniSvet(vytvorStav(),"znacky");
  const u=aktualniUloha(s); const r=odpovez(s,u.spravna); assert.equal(r.spravne,true);
  s=r.stav; assert.equal(pokrok(s).hotove,1); assert.equal(pokrok(s).celkem,ULOhyLen());
  function ULOhyLen(){return ULOHY.length;} });
test("špatná odpověď netrestá, vysvětlení se ukáže",()=>{ let s=zacniSvet(vytvorStav(),"ztraceni");
  const u=aktualniUloha(s); const r=odpovez(s,(u.spravna+1)%u.odpovedi.length);
  assert.equal(r.spravne,false); assert.ok(r.vysvetleni.cs); });
test("lokální uložení a načtení",()=>{ const m=new Map();
  const ul={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};
  uloz(zacniSvet(vytvorStav(),"prechazeni"),ul); assert.equal(nacti(ul).svet,"prechazeni"); });
test("rodičovská sekce: 5 kategorií, aktualizace bez PINu, účet prepared off",()=>{
  assert.equal(KATEGORIE_RODICU.length,5); assert.equal(vyzadujePin("aktualizace"),false);
  assert.equal(vyzadujePin("profil-ditete"),true);
  assert.equal(UCET_RODICE.stav,"prepared"); assert.equal(UCET_RODICE.zapnuto,false); });
test("Control registrace prepared/hidden/přepínače off",()=>{
  const c=JSON.parse(readFileSync(new URL("../control-registrace.json",import.meta.url),"utf8"));
  assert.equal(c.stav,"prepared"); assert.equal(c.rozcestnik.viditelnost,"hidden");
  assert.ok(Object.values(c.prepinace).every(v=>v===false)); });
