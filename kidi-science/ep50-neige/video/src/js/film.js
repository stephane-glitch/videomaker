/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "N", at: T("b"), tr: "up" },
  { set: "K", at: T("c"), tr: "whip" },
  { set: "K", at: cue("c-2") - 0.25, tr: "whip" },
  { set: "K", at: cue("c-3") - 0.25, tr: "whip" },
  { set: "F", at: T("d"), tr: "down" },
  { set: "F", at: cue("d-2") - 0.25, tr: "whip" },
  { set: "F", at: cue("d-2", "trouver") - 0.5, tr: "whip" },
  { set: "F", at: cue("d-3") - 0.25, tr: "whipL" },
  { set: "W", at: cue("d-4") - 0.25, tr: "whip" },
  { set: "E", at: T("e"), tr: "whip" },
  { set: "E", at: cue("e-2", "lumière") - 0.45, tr: "whip" },
  { set: "E", at: cue("e-3") - 0.25, tr: "whip" },
  { set: "A", at: cue("e-3", "pour") - 0.5, tr: "whip" },
  { set: "R", at: cue("e-4") - 0.25, tr: "up" },
  { set: "A", at: T("z"), tr: "down" },
];
