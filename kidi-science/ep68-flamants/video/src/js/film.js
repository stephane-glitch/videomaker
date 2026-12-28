/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "L", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "L", at: COUPE.NIDS, tr: "whip" },
  { set: "I", at: COUPE.IDEES, tr: "up" },
  { set: "L", at: COUPE.REPAS, tr: "down" },
  { set: "A", at: COUPE.ALGUE1, tr: "cut" },
  { set: "B", at: COUPE.BEC1, tr: "whip" },
  { set: "K", at: COUPE.PASSOIRE, tr: "whip" },
  { set: "Q", at: COUPE.LAMELLES, tr: "whip" },
  { set: "F", at: COUPE.PLUME1, tr: "cut" },
  { set: "R", at: COUPE.LAIT, tr: "whip" },
  { set: "F", at: COUPE.DIETE, tr: "whip" },
  { set: "Z", at: COUPE.ZOO1, tr: "whip" },
  { set: "M", at: COUPE.PARADE, tr: "whip" },
  { set: "L", at: COUPE.CAROTTE1, tr: "whip" },
  { set: "I", at: COUPE.REVE, tr: "up" },
  { set: "L", at: COUPE.PLUMES2, tr: "down" },
  { set: "S", at: COUPE.SAUMON, tr: "whip" },
  { set: "L", at: COUPE.FIN, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
