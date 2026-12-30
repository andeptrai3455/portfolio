// Pose IDs correspond to portrait/render/generate.mjs. Zero is the resting pose.
export const gaze = {
  left: [0, 16, 17, 18, 19, 20],
  right: [0, 48, 49, 50, 51, 52],
  up: [0, 84, 85, 86, 87, 88],
  down: [0, 115, 116, 117, 118, 119],
};

export const blink = [9, 10, 11, 12, 13, 14, 0];
export const winkLeft = [201, 202, 203, 204, 205, 206, 207, 208, 0];
export const winkRight = [211, 212, 213, 214, 215, 216, 217, 218, 0];
export const eyes = {
  left: [0.422, 0.39],
  right: [0.596, 0.382],
  center: [0.509, 0.386],
};
export function tapExpression(x, y, rect) {
  const nx = (x - rect.left) / rect.width,
    ny = (y - rect.top) / rect.height;
  const near = ([cx, cy]) =>
    Math.hypot((nx - cx) / 0.074, (ny - cy) / 0.062) <= 1;
  return near(eyes.left) ? winkLeft : near(eyes.right) ? winkRight : smile;
}
export const peakSmile = 153;
export const smile = [
  138,
  139,
  140,
  141,
  142,
  143,
  144,
  146,
  148,
  150,
  peakSmile,
  150,
  148,
  146,
  144,
  179,
  180,
  181,
  182,
  183,
  184,
  185,
  0,
];

export const timing = {
  frame: 1000 / 24,
  turn: 30,
  holdSmile: 780,
  holdWink: 128,
  press: 330,
  idle: 3600,
  idleVariation: 1100,
};

// Eye midpoint in the uncropped square. A margin between the axes prevents
// rapid left/up switching near a diagonal.
export function directionAt(x, y, rect, last) {
  const dx = (x - rect.left) / rect.width - eyes.center[0];
  const dy = (y - rect.top) / rect.height - eyes.center[1];
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  const vertical = last === "up" || last === "down";
  const horizontal = ax - ay > (vertical ? 0.045 : -0.045);
  const dir = horizontal ? (dx < 0 ? "left" : "right") : dy < 0 ? "up" : "down";
  const level = Math.min(
    gaze[dir].length - 1,
    Math.round(Math.max(ax, ay) * 14),
  );
  return { dir, level };
}
