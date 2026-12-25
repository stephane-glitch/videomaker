/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "F", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "F", at: T("b"), tr: "whip" },
  { set: "P", at: COUPE.DESSOUS1, tr: "cut" },
  { set: "M", at: COUPE.BAVE1, tr: "whip" },
  { set: "V", at: COUPE.VITESSE1, tr: "whip" },
  { set: "T", at: COUPE.TETE1, tr: "whip" },
  { set: "R", at: COUPE.RAPE1, tr: "cut" },
  { set: "F", at: COUPE.FIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
