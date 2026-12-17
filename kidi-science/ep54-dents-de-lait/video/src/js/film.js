/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "D", at: T("d"), tr: "down" },
  { set: "T", at: cue("d-4", "six") - 0.75, tr: "whip" },
  { set: "B", at: cue("d-5") - 0.25, tr: "whipL" },
  { set: "E", at: T("e"), tr: "down" },
  { set: "K", at: cue("e-3") - 0.25, tr: "up" },
  { set: "Z", at: T("z"), tr: "whip" },
];
