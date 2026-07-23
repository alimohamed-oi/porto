/* ==========================================================================
   WALL COMPOSITION
   Fixed pyramid arrangement, expressed as percentages of the stage element.
   This is what keeps the TV wall matching the reference composition instead
   of collapsing into a generic grid — every set is hand-placed.
   left/top/width/height are % of the stage box (which itself keeps a fixed
   aspect-ratio), so the whole picture scales as one unit on every screen.
   ========================================================================== */

const wallLayout = [
  // ---- top row (smallest, furthest back) ----
  { key: "p6",      left: 25.5, top: 4,  width: 21, height: 26, tilt: -2, z: 2 },
  { key: "p7",      left: 53.5, top: 5,  width: 21, height: 26, tilt: 2,  z: 2 },

  // ---- middle row ----
  { key: "p4",      left: 10,   top: 32, width: 24, height: 30, tilt: -1.5, z: 5 },
  { key: "about",   left: 38,   top: 29, width: 24, height: 31, tilt: 0,    z: 6 },
  { key: "p5",      left: 66,   top: 32, width: 24, height: 30, tilt: 1.5,  z: 5 },

  // ---- bottom row (largest, closest to camera) ----
  { key: "p1",      left: 1,    top: 62, width: 24, height: 35, tilt: -2, z: 9 },
  { key: "p2",      left: 25.5, top: 64, width: 24, height: 35, tilt: -1, z: 8 },
  { key: "p3",      left: 50,   top: 64, width: 24, height: 35, tilt: 1,  z: 8 },
  { key: "contact", left: 74.5, top: 62, width: 24, height: 35, tilt: 2,  z: 9 }
];
