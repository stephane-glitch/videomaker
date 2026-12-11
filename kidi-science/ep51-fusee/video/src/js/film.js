/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "B", at: cue("b-3") - 0.25, tr: "whip" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "C", at: cue("c-1", "Dans") - 0.3, tr: "cut" },
  { set: "C", at: cue("c-2") - 0.25, tr: "whip" },
  { set: "C", at: cue("c-4") + 0.15, tr: "whip" },
  { set: "C", at: cue("c-4", "Pour") - 0.3, tr: "whipL" },
  { set: "D", at: T("d"), tr: "cut" },
  { set: "S", at: cue("d-2", "l'espace") - 0.35, tr: "up" },
  { set: "D", at: cue("d-4") - 0.25, tr: "whip" },
  { set: "S", at: cue("d-5", "quand") - 0.35, tr: "up" },
  { set: "O", at: T("e"), tr: "up" },
  { set: "A", at: T("z"), tr: "down" },
];
