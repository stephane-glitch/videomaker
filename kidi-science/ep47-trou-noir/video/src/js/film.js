/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le générique, puis le montage : quel décor à quel moment, et comment on y arrive.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
  { set: "E", at: cue("b-2") - 0.25, tr: "whip" },
  { set: "A", at: cue("b-3") - 0.25, tr: "whipL" },
  { set: "K", at: cue("b-4") - 0.25, tr: "up" },
  { set: "C", at: T("c"), tr: "whip" },
  { set: "P", at: cue("c-3") - 0.25, tr: "whip" },
  { set: "Q", at: cue("c-3", "bille") - 0.35, tr: "cut" },
  { set: "D", at: T("d"), tr: "whip" },
  { set: "O", at: cue("d-3") - 0.25, tr: "whip" },
  { set: "Z", at: T("z"), tr: "whipL" },
];
