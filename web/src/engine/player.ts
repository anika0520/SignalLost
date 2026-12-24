// First-person body: look, walk, head sway, collision against axis-aligned footprints. Works with pointer lock, drag, keys only, or touch.
import * as THREE from 'three';
import type { World } from '../world/kit.ts';
import { audio } from '../audio/audio.ts';
import { save } from '../game/store.ts';
const STEP: Record<string, string> = { stone: 'stone', wet: 'wet', snow: 'snow', hard: 'hard' };
export class Player {
  p = new THREE.Vector3();
  v = new THREE.Vector3();
  yaw = 0;
  pitch = 0;
  keys = new Set<string>();
  on = false;
  locked = false;
  private ty = 0;
  private tp = 0;
  private bob = 0;
  private dist = 0;
  private drag: { x: number; y: number; id: number } | null = null;
  move = { x: 0, y: 0 };
  h = 1.68;
  private w: World | null = null;
  onLock: (l: boolean) => void = () => {};
  private lean = 0;
  canLock = true;
  moved = 0;
  constructor(private el: HTMLElement) {
    addEventListener('keydown', e => {
      if (!this.on || (e.target as HTMLElement).closest?.('input,textarea,select')) return;
      this.keys.add(e.code);
      if (['ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
    });
    addEventListener('keyup', e => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.el;
      this.onLock(this.locked);
    });
    el.addEventListener('pointerdown', e => {
      if (!this.on) return;
      if (e.pointerType === 'mouse' && this.canLock && !this.locked) this.lock();
      this.drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    addEventListener('pointerup', () => (this.drag = null));
    addEventListener('pointercancel', () => (this.drag = null));
    addEventListener('pointermove', e => {
      if (!this.on) return;
      const k = 0.0021 * save.settings.sens;
      if (this.locked) this.look(e.movementX * k, e.movementY * k);
      else if (this.drag && this.drag.id === e.pointerId) {
        const q = e.pointerType === 'mouse' ? 1.7 : 2.6;
        this.look((e.clientX - this.drag.x) * k * q, (e.clientY - this.drag.y) * k * q);
        this.drag.x = e.clientX;
        this.drag.y = e.clientY;
      }
    });
  }
  look(dx: number, dy: number) {
    if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6) return;
    this.ty -= dx;
    this.tp = Math.max(-1.35, Math.min(1.35, this.tp - dy * (save.settings.invert ? -1 : 1)));
  }
  lock() {
    try {
      const r = this.el.requestPointerLock?.() as unknown as Promise<void> | undefined;
      r?.catch?.(() => {
        this.canLock = false;
      });
    } catch {
      this.canLock = false;
    }
  }
  free() {
    if (document.pointerLockElement) document.exitPointerLock();
    this.keys.clear();
    this.drag = null;
  }
  place(w: World) {
    this.w = w;
    this.p.set(w.spawn.p[0], this.floor(w.spawn.p[0], w.spawn.p[2]), w.spawn.p[2]);
    this.yaw = this.ty = w.spawn.yaw;
    this.pitch = this.tp = w.spawn.pitch ?? 0;
    this.v.set(0, 0, 0);
  }
  aim(yaw: number, pitch: number) {
    this.yaw = this.ty = yaw;
    this.pitch = this.tp = pitch;
  }
  floor(x: number, z: number) {
    const w = this.w;
    if (!w) return 0;
    if (w.floor) return w.floor(x, z);
    if (w.id === 'hongkong') {
      const a = Math.abs(x);
      return a < 3.6 ? 0 : a > 3.75 ? 0.13 : (0.13 * (a - 3.6)) / 0.15;
    }
    return 0;
  }
  private hit(x: number, z: number) {
    const w = this.w!,
      r = 0.3,
      B = w.bounds;
    if (x < B[0] + r || x > B[2] - r || z < B[1] + r || z > B[3] - r) return true;
    if (w.circle) {
      const d = Math.hypot(x, z);
      if (d < w.circle[0] || d > w.circle[1]) return true;
    }
    for (const c of w.b.col) if (x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) return true;
    return false;
  }
  update(dt: number, cam: THREE.PerspectiveCamera, frozen = false) {
    const k = this.keys;
    let ix = this.move.x,
      iz = this.move.y;
    if (!frozen && this.on) {
      if (k.has('KeyW') || k.has('ArrowUp')) iz += 1;
      if (k.has('KeyS') || k.has('ArrowDown')) iz -= 1;
      if (k.has('KeyD')) ix += 1;
      if (k.has('KeyA')) ix -= 1;
      if (k.has('ArrowLeft')) this.ty += dt * 1.7;
      if (k.has('ArrowRight')) this.ty -= dt * 1.7;
      if (k.has('PageUp')) this.tp = Math.min(1.35, this.tp + dt);
      if (k.has('PageDown')) this.tp = Math.max(-1.35, this.tp - dt);
    } else {
      ix = iz = 0;
    }
    const s = 1 - Math.exp(-dt * (save.settings.motion ? 60 : 26));
    this.yaw += (this.ty - this.yaw) * s;
    this.pitch += (this.tp - this.pitch) * s;
    const l = Math.hypot(ix, iz);
    if (l > 1) {
      ix /= l;
      iz /= l;
    }
    const run = k.has('ShiftLeft') || k.has('ShiftRight'),
      sp = run ? 4.4 : 2.35;
    const sy = Math.sin(this.yaw),
      cy = Math.cos(this.yaw);
    const tx = (ix * cy - iz * sy) * sp,
      tz = (-ix * sy - iz * cy) * sp;
    const a = 1 - Math.exp(-dt * 9);
    this.v.x += (tx - this.v.x) * a;
    this.v.z += (tz - this.v.z) * a;
    if (this.w) {
      const nx = this.p.x + this.v.x * dt,
        nz = this.p.z + this.v.z * dt;
      if (!this.hit(nx, this.p.z)) this.p.x = nx;
      else this.v.x *= 0.2;
      if (!this.hit(this.p.x, nz)) this.p.z = nz;
      else this.v.z *= 0.2;
      const fy = this.floor(this.p.x, this.p.z);
      this.p.y += (fy - this.p.y) * (1 - Math.exp(-dt * 12));
    }
    const spd = Math.hypot(this.v.x, this.v.z);
    this.dist += spd * dt;
    this.moved += spd * dt;
    const L = run ? 1.05 : 0.74;
    if (this.dist > L) {
      this.dist -= L;
      if (spd > 0.5) audio.step(STEP[this.w?.step ?? 'hard']);
    }
    const m = save.settings.motion ? 0 : 1;
    this.bob += (Math.min(1, spd / 2.4) - this.bob) * (1 - Math.exp(-dt * 6));
    const ph = (this.dist / L) * Math.PI;
    this.lean += (-ix * 0.006 * m - this.lean) * (1 - Math.exp(-dt * 5));
    const t = performance.now() / 1000;
    cam.position.set(
      this.p.x + Math.cos(this.yaw) * Math.sin(ph) * 0.012 * this.bob * m,
      this.p.y + this.h - Math.abs(Math.sin(ph)) * 0.03 * this.bob * m + Math.sin(t * 1.1) * 0.0035 * m,
      this.p.z - Math.sin(this.yaw) * Math.sin(ph) * 0.012 * this.bob * m,
    );
    cam.rotation.set(this.pitch + Math.sin(t * 0.7) * 0.0008 * m, this.yaw + Math.sin(t * 0.53) * 0.0008 * m, this.lean, 'YXZ');
  }
}
