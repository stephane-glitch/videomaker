/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-1", "près") - 0.3, tr: "cut" },
  { set: "A", at: cue("b-4") - 0.25, tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "H", at: cue("c-2") - 0.25, tr: "whip" },
  { set: "C", at: cue("c-3") - 0.25, tr: "whipL" },
  { set: "H", at: cue("c-5") - 0.25, tr: "whip" },
  { set: "A", at: T("d"), tr: "whip" },
  { set: "D", at: cue("d-2") - 0.25, tr: "down" },
  { set: "A", at: T("e"), tr: "up" },
  { set: "S", at: cue("e-2", "Prends") - 0.3, tr: "whip" },
  { set: "A", at: cue("e-2", "alors") - 0.55, tr: "whipL" },
  { set: "A", at: T("z"), tr: "whip" },
];
