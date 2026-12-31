/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: COUPE.TOIT, tr: "whip" },
  { set: "E", at: COUPE.SOLEIL, tr: "up" },
  { set: "H", at: COUPE.CENT, tr: "whip" },
  { set: "V", at: COUPE.VITESSE, tr: "whip" },
  { set: "I", at: COUPE.ALLUMETTE, tr: "up" },
  { set: "R", at: COUPE.AIR, tr: "down" },
  { set: "P", at: COUPE.POMPE, tr: "whip" },
  { set: "R", at: COUPE.LAHAUT, tr: "up" },
  { set: "A", at: COUPE.TRAIT, tr: "whip" },
  { set: "R", at: COUPE.EVAPORE, tr: "cut" },
  { set: "A", at: COUPE.FINI, tr: "cut" },
  { set: "S", at: COUPE.COMETE, tr: "whip" },
  { set: "I", at: COUPE.CAMION, tr: "up" },
  { set: "S", at: COUPE.TERRE, tr: "down" },
  { set: "N", at: COUPE.PLUIE, tr: "whip" },
  { set: "E", at: COUPE.GROS, tr: "up" },
  { set: "N", at: COUPE.BOLIDE, tr: "down" },
  { set: "T", at: COUPE.POUSSIERE, tr: "up" },
  { set: "I", at: COUPE.PARACHUTES, tr: "whip" },
  { set: "A", at: COUPE.FINE, tr: "down" },
  { set: "Z", at: COUPE.PARIS, tr: "whip" },
  { set: "A", at: COUPE.MONTOIT, tr: "whipL" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
