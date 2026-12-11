/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "vitre") + 0.4, tr: "cut" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "X", at: cue("c-1", "Quand") - 0.3, tr: "whip" },
  { set: "T", at: cue("c-2") - 0.25, tr: "down" },
  { set: "X", at: T("d"), tr: "whip" },
  { set: "P", at: cue("d-3") - 0.25, tr: "whip" },
  { set: "A", at: T("z"), tr: "whipL" },
];
