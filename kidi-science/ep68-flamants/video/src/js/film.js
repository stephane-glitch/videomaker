/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "L", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "L", at: T("b"), tr: "whip" },
  { set: "A", at: COUPE.ALGUE1, tr: "cut" },
  { set: "B", at: COUPE.BEC1, tr: "whip" },
  { set: "F", at: COUPE.PLUME1, tr: "cut" },
  { set: "Z", at: COUPE.ZOO1, tr: "whip" },
  { set: "L", at: COUPE.CAROTTE1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
