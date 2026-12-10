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
  { set: "X", at: cue("d-3") - 0.3, tr: "whip" },
  { set: "D", at: cue("d-4") - 0.2, tr: "whipL" },
  { set: "Y", at: T("e"), tr: "whip" },
  { set: "A", at: T("z"), tr: "whipL" },
];
