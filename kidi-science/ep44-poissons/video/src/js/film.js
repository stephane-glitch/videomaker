/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "L", at: cue("c-2", "lames") - 0.3, tr: "cut" },
  { set: "A", at: T("d"), tr: "whipL" },
  { set: "D", at: cue("d-2") - 0.25, tr: "whip" },
  { set: "B", at: cue("d-3", "sous") - 0.3, tr: "down" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "A", at: T("z"), tr: "whipL" },
];
