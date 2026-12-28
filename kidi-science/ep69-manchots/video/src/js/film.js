/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "I", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "I", at: T("b"), tr: "whip" },
  { set: "N", at: COUPE.GLOBE, tr: "up" },
  { set: "I", at: COUPE.BANQ2, tr: "down" },
  { set: "F", at: COUPE.CHAUD, tr: "up" },
  { set: "I", at: COUPE.EXPRES, tr: "down" },
  { set: "P", at: COUPE.PATTE1, tr: "cut" },
  { set: "E", at: COUPE.ESCALIER, tr: "whip" },
  { set: "P", at: COUPE.PATTE2, tr: "whipL" },
  { set: "K", at: COUPE.TALONS, tr: "cut" },
  { set: "C", at: COUPE.MANTEAU1, tr: "whip" },
  { set: "B", at: COUPE.BEURRE, tr: "whip" },
  { set: "K", at: COUPE.NEIGE, tr: "whipL" },
  { set: "T", at: COUPE.TORTUE1, tr: "whip" },
  { set: "U", at: COUPE.DESSUS, tr: "up" },
  { set: "V", at: COUPE.THERMO, tr: "down" },
  { set: "U", at: COUPE.VAGUE, tr: "up" },
  { set: "T", at: COUPE.OLA, tr: "down" },
  { set: "O", at: COUPE.OEUF1, tr: "whip" },
  { set: "M", at: COUPE.MER, tr: "down" },
  { set: "Q", at: COUPE.CHANT, tr: "whip" },
  { set: "I", at: COUPE.FIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
