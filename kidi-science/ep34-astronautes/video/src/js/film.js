/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "M", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "O", at: T("b"), tr: "whip" },
  { set: "N", at: cue("b-3", "mais") - 0.25, tr: "up" },
  { set: "C", at: T("e"), tr: "whip" },
  { set: "T", at: T("f"), tr: "whip" },
  { set: "W", at: T("h"), tr: "whip" },
  { set: "S", at: T("i"), tr: "whip" },
  { set: "H", at: cue("i-4", "Mais") - 0.2, tr: "whip" },
  { set: "M", at: T("z"), tr: "whipL" },
];
