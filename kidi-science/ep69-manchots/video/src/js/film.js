/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "I", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "I", at: T("b"), tr: "whip" },
  { set: "P", at: COUPE.PATTE1, tr: "cut" },
  { set: "C", at: COUPE.MANTEAU1, tr: "whip" },
  { set: "T", at: COUPE.TORTUE1, tr: "whip" },
  { set: "O", at: COUPE.OEUF1, tr: "whip" },
  { set: "I", at: COUPE.FIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
