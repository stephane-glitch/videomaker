/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "caméléon") - 0.25, tr: "whip" },
  { set: "B", at: cue("b-1", "Vert") - 0.4, tr: "whipL" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "C", at: cue("c-2", "près") - 0.35, tr: "cut" },
  { set: "C", at: cue("d-3") - 0.25, tr: "whip" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "A", at: T("z"), tr: "whip" },
];
