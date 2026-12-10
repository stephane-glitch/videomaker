/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "C", at: T("c"), tr: "down" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "A", at: cue("d-2", "taille") - 0.7, tr: "whip" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "F", at: T("f"), tr: "up" },
  { set: "A", at: T("h"), tr: "whip" },
];
