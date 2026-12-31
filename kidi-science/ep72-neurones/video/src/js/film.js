/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: COUPE.PLANCHE, tr: "whip" },
  { set: "I", at: COUPE.CABLE, tr: "up" },
  { set: "N", at: COUPE.COURANT, tr: "whip" },
  { set: "I", at: COUPE.PASCABLE, tr: "whipL" },
  { set: "D", at: COUPE.DOMINOS, tr: "whip" },
  { set: "N", at: COUPE.RELEVE, tr: "whip" },
  { set: "V", at: COUPE.COURSE, tr: "whip" },
  { set: "M", at: COUPE.MYELINE, tr: "whip" },
  { set: "B", at: COUPE.CHOC, tr: "whip" },
  { set: "A", at: COUPE.RALENTI, tr: "cut" },
  { set: "S", at: COUPE.BOUT, tr: "whip" },
  { set: "T", at: COUPE.VOYAGE, tr: "up" },
  { set: "A", at: COUPE.RACCOURCI, tr: "whip" },
  { set: "B", at: COUPE.MOELLE, tr: "whip" },
  { set: "R", at: COUPE.REGLE, tr: "whip" },
  { set: "B", at: COUPE.TRAJET, tr: "whip" },
  { set: "K", at: COUPE.FORET, tr: "up" },
  { set: "Y", at: COUPE.COMPTE, tr: "whip" },
  { set: "K", at: COUPE.RELIE, tr: "whipL" },
  { set: "H", at: COUPE.PRE, tr: "whip" },
  { set: "A", at: COUPE.FIN, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
