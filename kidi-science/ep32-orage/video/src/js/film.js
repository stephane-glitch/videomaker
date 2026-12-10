/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "N", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "J", at: T("b"), tr: "whip" },
  { set: "I", at: T("d"), tr: "up" },
  { set: "N", at: T("e"), tr: "down" },
  { set: "D", at: cue("f-3", "La") - 0.3, tr: "whip" },
  { set: "S", at: T("h"), tr: "whip" },
  { set: "T", at: cue("h-3", "Et") - 0.25, tr: "up" },
  { set: "N", at: T("k"), tr: "down" },
];
