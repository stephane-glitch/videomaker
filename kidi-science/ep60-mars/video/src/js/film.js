/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
{
  const S = set("A", [["world", 1]], { res: 2 });
  S.cam = camKeys([[0, { x: 960, y: 540, z: 1 }]]);
  P({ pts: rect(0, 0, 1920, 1080), fill: "#141b3d", stock: "sugar", lift: 0, pad: 0, jmp: 0 });
}
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: T("b"), tr: "whip" },
];
