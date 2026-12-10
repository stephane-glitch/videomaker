/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "P", at: T("p"), tr: "up" },
  { set: "D", at: T("d"), tr: "down" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "F", at: T("f"), tr: "whip" },
  { set: "B", at: T("h"), tr: "whipL" },
  { set: "A", at: cue("k-2", "Bouh") - 0.05, tr: "cut" },
];
