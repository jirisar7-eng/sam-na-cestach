// Stav a logika: jedna otázka najednou, max. 3 odpovědi, bez časových limitů,
// bez známek a trestu. Pokrok jen lokálně (úložiště dodá volající).
import { ULOHY, ulohySveta } from "./obsah.mjs";
export function vytvorStav(){ return { verze:"0.1.0", jazyk:"cs", svet:null, index:0,
  odpovedi:{}, casovyLimit:null, klidnyRezim:true }; }
export function zacniSvet(stav, svet){ const u=ulohySveta(svet);
  if(!u.length) throw new Error("Neznámý svět: "+svet);
  return { ...stav, svet, index:0 }; }
export function aktualniUloha(stav){ if(!stav.svet) return null;
  return ulohySveta(stav.svet)[stav.index] ?? null; }
export function odpovez(stav, volba){ const u=aktualniUloha(stav);
  if(!u) throw new Error("Není aktivní úloha.");
  if(!Number.isInteger(volba)||volba<0||volba>=u.odpovedi.length) throw new Error("Neplatná volba.");
  const spravne = volba===u.spravna;
  const novy = { ...stav, odpovedi:{...stav.odpovedi,[u.id]:{volba,spravne}},
    index: Math.min(stav.index+1, ulohySveta(stav.svet).length) };
  return { stav:novy, spravne, vysvetleni:u.vysvetleni,
    hotovo: novy.index>=ulohySveta(stav.svet).length }; }
export function pokrok(stav){ const celkem=ULOhyPocet(); const hotove=Object.keys(stav.odpovedi).length;
  const spravne=Object.values(stav.odpovedi).filter(o=>o.spravne).length;
  return { hotove, spravne, celkem }; }
function ULOhyPocet(){ return ULOHY.length; }
export function uloz(stav, uloziste){ uloziste.setItem("sam-na-cestach:stav", JSON.stringify(stav)); }
export function nacti(uloziste){ const s=uloziste.getItem("sam-na-cestach:stav");
  return s ? { ...vytvorStav(), ...JSON.parse(s) } : vytvorStav(); }
