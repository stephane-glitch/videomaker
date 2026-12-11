/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "début") - 0.4, tr: "whip" },
  { set: "F", at: cue("b-3") - 0.25, tr: "whip" },
  { set: "B", at: cue("b-4") - 0.25, tr: "whipL" },
  { set: "M", at: cue("b-4", "sentent") - 0.2, tr: "cut" },
  { set: "B", at: cue("b-4", "suivent") - 0.5, tr: "cut" },
  { set: "A", at: T("c"), tr: "whip" },
  { set: "T", at: cue("c-3") - 0.25, tr: "whip" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "S", at: cue("d-3") - 0.25, tr: "whip" },
  { set: "A", at: T("z"), tr: "whipL" },
  { set: "N", at: cue("z-1", "là-haut") - 0.3, tr: "up" },
];
