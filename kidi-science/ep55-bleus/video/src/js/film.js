/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "down" },
  { set: "D", at: T("d"), tr: "down" },
  { set: "A", at: cue("d-3") - 0.25, tr: "up" },
  { set: "B", at: T("e"), tr: "down" },
  { set: "H", at: cue("e-3") - 0.25, tr: "whip" },
  { set: "A", at: T("z"), tr: "whip" },
];
