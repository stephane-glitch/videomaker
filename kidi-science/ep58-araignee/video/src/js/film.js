/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: COUPE.B1, tr: "whip" },
  { set: "C", at: COUPE.C1, tr: "whip" },
  { set: "N", at: COUPE.N1, tr: "up" },
  { set: "A", at: COUPE.A2, tr: "whip" },
];
