/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: T("b"), tr: "down" },
  { set: "K", at: cue("e-2") - 0.25, tr: "whip" },
  { set: "B", at: cue("e-4") - 0.25, tr: "whipL" },
  { set: "A", at: cue("e-5") - 0.2, tr: "whip" },
  { set: "C", at: cue("e-6", "Lave") - 0.25, tr: "whip" },
];
