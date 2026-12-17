/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: COUPE.A2, tr: "whip" },
  { set: "C", at: COUPE.C1, tr: "whip" },
  { set: "B", at: COUPE.B1, tr: "whip" },
  { set: "C", at: COUPE.C2, tr: "whip" },
  { set: "B", at: COUPE.B2, tr: "whipL" },
  { set: "C", at: COUPE.C3, tr: "whip" },
  { set: "A", at: COUPE.A3, tr: "whip" },
  { set: "B", at: COUPE.B3, tr: "cut" },
  { set: "A", at: COUPE.A4, tr: "cut" },
  { set: "H", at: COUPE.H1, tr: "up" },
  { set: "E", at: COUPE.E1, tr: "whip" },
  { set: "B", at: COUPE.B4, tr: "whipL" },
  { set: "H", at: COUPE.H2, tr: "up" },
  { set: "A", at: COUPE.A5, tr: "whip" },
];
