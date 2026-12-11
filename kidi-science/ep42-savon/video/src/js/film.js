/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "whip" },
  { set: "C", at: T("c"), tr: "down" },
  { set: "B", at: cue("d-2", "Mais") - 0.2, tr: "whip" },
  { set: "A", at: T("e"), tr: "whip" },
  { set: "S", at: cue("e-2") - 0.25, tr: "down" },
  { set: "A", at: T("z"), tr: "up" },
];
