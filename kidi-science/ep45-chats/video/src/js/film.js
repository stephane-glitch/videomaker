/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "ronron") - 0.3, tr: "whip" },
  { set: "P", at: cue("b-2") - 0.25, tr: "cut" },
  { set: "B", at: cue("b-4") - 0.25, tr: "whipL" },
  { set: "A", at: T("c"), tr: "whip" },
  { set: "V", at: cue("c-2", "Un") - 0.3, tr: "whip" },
  { set: "N", at: cue("c-3") - 0.25, tr: "whipL" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "Q", at: cue("d-2", "guépard") - 0.5, tr: "whip" },
  { set: "A", at: cue("z-1", "regarde") - 0.35, tr: "whipL" },
];
