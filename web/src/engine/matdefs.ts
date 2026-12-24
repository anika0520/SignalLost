// Shared by the renderer and the offline light baker: what each surface is made of.
// avg = linear average albedo of the texture, so the baker bounces the right colour.
export interface MatDef {
  tex: string;
  avg: [number, number, number];
  scale: number;
  tint?: [number, number, number];
  rough?: number;
  metal?: number;
  bump?: number;
  kind?: 'std' | 'ground' | 'glass' | 'sign' | 'screen' | 'snow' | 'glow' | 'water' | 'city'; // shader family
  wet?: number; // 0..1 how much standing water / film
  weather?: number; // 0..1 procedural grime
  emissive?: number; // multiplies texture or tint
  unbaked?: boolean;
  double?: boolean;
  interior?: boolean;
  sheet?: string;
  text?: boolean;
  noShadow?: boolean;
}
const T: Record<string, [number, number, number]> = {
  limestone: [0.5, 0.46, 0.4],
  plaster: [0.777, 0.764, 0.739],
  stonewall: [0.51, 0.46, 0.385],
  rooftile: [0.405, 0.211, 0.123],
  wood: [0.657, 0.65, 0.642],
  asphalt: [0.093, 0.093, 0.097],
  concrete: [0.561, 0.55, 0.529],
  facadetile: [0.61, 0.6, 0.57],
  metal: [0.687, 0.676, 0.671],
  snow: [0.828, 0.862, 0.91],
  rock: [0.164, 0.15, 0.144],
  hqfloor: [0.059, 0.064, 0.075],
  fabric: [0.694, 0.694, 0.694],
  siding: [0.68, 0.66, 0.64],
  alloy: [0.72, 0.72, 0.73],
  none: [1, 1, 1],
};
const d = (tex: string, tile: number, o: Partial<MatDef> = {}): MatDef => ({ tex, avg: T[tex], scale: 1 / tile, ...o });
export const MATERIALS: Record<string, MatDef> = {
  // Adriatic
  paving: d('limestone', 3, { kind: 'ground', wet: 0.85 }),
  paving2: d('limestone', 3, { wet: 0.4 }),
  plaster: d('plaster', 4, { weather: 1 }),
  stone: d('stonewall', 3, { weather: 0.8 }),
  trim: d('limestone', 5, { bump: 0.35, weather: 0.7, tint: [1.15, 1.12, 1.05] }),
  roof: d('rooftile', 2),
  shutter: d('wood', 1.6, { rough: 0.8 }),
  door: d('wood', 1.6, { rough: 0.8 }),
  iron: d('metal', 2, { tint: [0.05, 0.05, 0.055], rough: 0.9, metal: 0.6 }),
  window: d('none', 1, { kind: 'glass' }),
  leaf: d('fabric', 0.8, { double: true }),
  cloth: d('fabric', 0.8, { double: true }),
  sea: d('none', 1, { kind: 'water', unbaked: true, noShadow: true }),
  vista: d('plaster', 6, { weather: 0.6 }),
  hill: d('fabric', 5, { rough: 1 }),
  shore: d('rock', 7, { rough: 1, tint: [1.5, 1.5, 1.5] }),
  // Kowloon
  asphalt: d('asphalt', 3, { kind: 'ground', wet: 1 }),
  roadpaint: d('asphalt', 3, { kind: 'ground', wet: 0.8, tint: [6.6, 6.6, 6.2] }),
  kerb: d('concrete', 4, { wet: 0.7, weather: 0.5 }),
  pave: d('concrete', 2.4, { kind: 'ground', wet: 0.9, tint: [0.62, 0.62, 0.64] }),
  render: d('concrete', 4, { weather: 1, wet: 0.35 }),
  ftile: d('facadetile', 2.4, { weather: 1, wet: 0.4 }),
  steel: d('metal', 2, { rough: 0.8, bump: 0.4, metal: 0.75, weather: 0.4, wet: 0.3 }),
  paint: d('metal', 2, { rough: 0.7, bump: 0.4, metal: 0, wet: 0.4 }),
  tarp: d('fabric', 0.8, { double: true, rough: 0.55, wet: 0.5 }),
  carpaint: d('none', 1, { rough: 0.22, metal: 0.1, wet: 0.8 }),
  rubber: d('fabric', 0.8, { tint: [0.035, 0.035, 0.04], rough: 0.9 }),
  // Svalbard
  snow: d('snow', 6, { kind: 'snow' }),
  rock: d('rock', 12, { kind: 'snow' }),
  snowcap: d('snow', 6, { kind: 'snow' }),
  clad: d('siding', 2, { rough: 0.95 }),
  timber: d('wood', 2.4, { tint: [0.36, 0.3, 0.25] }),
  hull: d('none', 1, { rough: 0.3 }),
  // Headquarters
  hqfloor: d('hqfloor', 3, { kind: 'ground', wet: 0 }),
  panel: d('alloy', 2, { tint: [0.1, 0.11, 0.125], rough: 1.05, metal: 0.35, bump: 0.5 }),
  dark: d('alloy', 2, { tint: [0.045, 0.048, 0.055], rough: 1, metal: 0.3, bump: 0.4 }),
  brushed: d('metal', 1.5, { tint: [0.42, 0.43, 0.45], rough: 0.75, metal: 1, bump: 0.4 }),
  desk: d('wood', 2.6, { tint: [0.16, 0.125, 0.1], rough: 0.8 }),
  leather: d('fabric', 2.4, { tint: [0.05, 0.045, 0.045], rough: 0.55 }),
  cork: d('fabric', 1.1, { tint: [0.52, 0.36, 0.22] }),
  paper: d('fabric', 3, { tint: [1.1, 1.05, 0.93], bump: 0.2, double: true }),
  hqglass: d('none', 1, { kind: 'glass', interior: true }),
  city: d('none', 1, { kind: 'city', unbaked: true, noShadow: true }),
  // shared
  bulb: d('none', 1, { kind: 'glow', emissive: 1 }),
  sign: d('none', 1, { kind: 'sign', sheet: 'signs', text: true }),
  neon: d('none', 1, { kind: 'sign', sheet: 'neon', text: true, emissive: 1 }),
  decal: d('none', 1, { kind: 'sign', sheet: 'signs', text: true, wet: 1 }),
  screen: d('none', 1, { kind: 'screen', emissive: 1 }),
  plastic: d('none', 1, { rough: 0.45 }),
};
