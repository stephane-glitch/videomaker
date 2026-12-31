/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: COUPE.MENAGE, tr: "whip" },
  { set: "B", at: COUPE.NEZ, tr: "cut" },
  { set: "C", at: COUPE.POSTE, tr: "cut" },
  { set: "I", at: COUPE.BRIQUE, tr: "up" },
  { set: "C", at: COUPE.REFLEXE, tr: "down" },
  { set: "D", at: COUPE.TROIS, tr: "whip" },
  { set: "A", at: COUPE.TETE, tr: "cut" },
  { set: "D", at: COUPE.DEUX, tr: "cut" },
  { set: "I", at: COUPE.SODA, tr: "up" },
  { set: "D", at: COUPE.UN, tr: "down" },
  { set: "B", at: COUPE.JAILLIT, tr: "cut" },
  { set: "A", at: COUPE.DEHORS, tr: "cut" },
  { set: "I", at: COUPE.OUVERTS, tr: "up" },
  { set: "A", at: COUPE.LEGENDE, tr: "down" },
  { set: "C", at: COUPE.FILS, tr: "whip" },
  { set: "I", at: COUPE.COURSE, tr: "up" },
  { set: "E", at: COUPE.CHERCHEURS, tr: "down" },
  { set: "H", at: COUPE.CLASSE, tr: "whip" },
  { set: "A", at: COUPE.COUDE, tr: "whip" },
  { set: "J", at: COUPE.SOLEIL, tr: "whip" },
  { set: "C", at: COUPE.DEUXFILS, tr: "cut" },
  { set: "K", at: COUPE.NUIT, tr: "whip" },
  { set: "C", at: COUPE.REPOS, tr: "cut" },
  { set: "K", at: COUPE.REVEIL, tr: "cut" },
  { set: "L", at: COUPE.ANIMAUX, tr: "whip" },
  { set: "A", at: COUPE.FIN, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
