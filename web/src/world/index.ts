import type { World } from './kit.ts';
import { buildRovinj } from './rovinj.ts';
import { buildHongKong } from './hongkong.ts';
import { buildLongyearbyen } from './longyearbyen.ts';
import { buildHQ } from './hq.ts';
export const WORLDS: Record<string, () => World> = {
  hq: buildHQ,
  rovinj: buildRovinj,
  hongkong: buildHongKong,
  longyearbyen: buildLongyearbyen,
};
