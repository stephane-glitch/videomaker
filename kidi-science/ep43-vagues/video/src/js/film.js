/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "W", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "mer") - 0.6, tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "O", at: cue("c-3") - 0.25, tr: "whip" },
  { set: "A", at: T("d"), tr: "whipL" },
];
