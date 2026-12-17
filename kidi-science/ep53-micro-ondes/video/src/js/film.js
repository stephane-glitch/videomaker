/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "F", at: cue("b-1", "Ce") - 0.12, tr: "up" },
  { set: "B", at: cue("b-2") - 0.3, tr: "down" },
  { set: "C", at: T("c"), tr: "down" },
  { set: "M", at: cue("c-3", "Comme") - 0.15, tr: "whip" },
  { set: "C", at: cue("c-4") - 0.12, tr: "whipL" },
  { set: "L", at: cue("c-5") - 0.25, tr: "down" },
  { set: "L", at: cue("c-5", "Elle") - 0.3, tr: "whip" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "V", at: cue("d-3") - 0.2, tr: "whip" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "B", at: cue("e-3") - 0.3, tr: "whip" },
  { set: "A", at: T("z"), tr: "whip" },
];
