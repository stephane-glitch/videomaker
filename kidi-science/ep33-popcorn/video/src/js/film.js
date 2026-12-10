/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "K", at: cue("e-3", "Et") - 0.3, tr: "whipL" },
  { set: "P", at: T("h"), tr: "whip" },
];
