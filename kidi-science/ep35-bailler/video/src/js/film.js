/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "P", at: cue("e-2", "Même") - 0.15, tr: "up" },
  { set: "A", at: T("f"), tr: "whip" },
  { set: "F", at: cue("f-3") - 0.2, tr: "whip" },
  { set: "K", at: cue("f-4") - 0.2, tr: "whip" },
  { set: "H", at: T("h"), tr: "whip" },
  { set: "A", at: T("z"), tr: "whipL" },
];
