/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "P", at: COUPE.PRE1, tr: "whip" },
  { set: "N", at: COUPE.SAV1, tr: "whip" },
  { set: "C", at: COUPE.CAR1, tr: "whip" },
  { set: "K", at: COUPE.CIE1, tr: "up" },
  { set: "V", at: COUPE.V1, tr: "whip" },
  { set: "R", at: COUPE.TOUR1, tr: "whip" },
  { set: "N", at: COUPE.SAV2, tr: "cut" },
  { set: "P", at: COUPE.PRE2, tr: "whipL" },
  { set: "A", at: COUPE.FIL2, tr: "whip" },
];
