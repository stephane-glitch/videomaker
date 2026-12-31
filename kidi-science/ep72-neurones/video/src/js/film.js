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
  { set: "B", at: COUPE.COURSE, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
