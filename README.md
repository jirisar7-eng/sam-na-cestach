# Sam na cestách — kostra 0.1.0

Schválená Jiřím 18. 12. 2026, zdroj v tomto repu; žádný deploy ani publikování.

Dopravní značky, přecházení a kolo, co dělat, když se ztratím. Pro děti 4–12 let, CZ+SK.
3 světy, 18 úloh (vlastní obsah). Jedna otázka najednou, max. 3 odpovědi,
bez časových limitů, známek a trestu; pokrok jen lokálně.

**Odborná správnost dopravních pravidel: NOT_VERIFIED.** Před jakýmkoli vydáním je nutná
odborná revize. Nic není pushnuté, nasazené ani publikované.

## Struktura
- `src/obsah.mjs` — světy a úlohy CZ+SK
- `src/aplikace.mjs` — stav a logika, lokální pokrok
- `src/rodice.mjs` — jednotná rodičovská sekce (5 kategorií, PIN jen na chráněné,
  aktualizace bez PINu, Účet rodiče / Synthesis ID prepared a vypnutý)
- `control-registrace.json` — Synthesis Control: prepared, hidden, přepínače off
- `nahled.html` — mobilní náhled 390 px (noindex), `screenshoty/` — jeho screenshot
- `testy/` — `node --test "testy/*.test.mjs"`
