/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 60 : « Y a-t-il de la vie sur Mars ? » — le générique, la pastille et la liste des plans.
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "T", at: 0 }, // la terrasse, la nuit
  { set: "O", at: COUPE.OC1, tr: "cut" }, // dans la lunette : Mars… et le petit bonhomme vert
  { set: "G", at: T("g"), tr: "whip" },
  { set: "E", at: T("b"), tr: "whip" }, // vue de l'espace : pas de bonshommes verts
  { set: "S", at: COUPE.SOL1, tr: "down" }, // le désert glacé
  { set: "R", at: COUPE.RX1, tr: "whip" }, // Mars est rouillée
  { set: "K", at: COUPE.KX1, tr: "whip" }, // les canaux des Martiens
  { set: "S", at: COUPE.BX2, tr: "whip" }, // retour au désert : et de l'eau ?
  { set: "L", at: COUPE.GAL1, tr: "whip" }, // les galets
  { set: "E", at: COUPE.ESP2, tr: "up" }, // le vent du Soleil emporte l'air
  { set: "S", at: COUPE.SOL2, tr: "whip" }, // le lac d'autrefois
  { set: "U", at: COUPE.EAU1, tr: "down" }, // sous l'eau, puis au microscope
  { set: "V", at: COUPE.VOY1, tr: "whip" }, // sept mois de voyage
  { set: "S", at: COUPE.SOL3, tr: "down" }, // l'atterrissage
  { set: "F", at: COUPE.FOR1, tr: "whip" }, // le forage, les tubes, les taches
  { set: "B", at: COUPE.LAB1, tr: "whip" }, // le laboratoire
  { set: "W", at: COUPE.TUB1, tr: "whip" }, // les tubes attendent
  { set: "S", at: COUPE.SOL4, tr: "whip" }, // la plaine des robots
  { set: "H", at: COUPE.HX1, tr: "whip" }, // le petit hélicoptère
  { set: "O", at: COUPE.OC2, tr: "whip" }, // dans la lunette : une chose verte, à antennes…
  { set: "T", at: COUPE.TER2, tr: "cut" }, // … c'est le nounours
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.28);
