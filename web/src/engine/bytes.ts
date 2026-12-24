// Binary assets. Normally plain .bin files. Some hosts only serve file types they know, so where a .bin isn't
// there, the same bytes are read from a JSON array of base64 lines beside it. See tools/hosted.py.
const hosted = 'claude' in window;
export async function bytes(path: string): Promise<ArrayBuffer> {
  const r = hosted ? null : await fetch(path).catch(() => null);
  if (r?.ok) return r.arrayBuffer();
  const j = await fetch(path.replace(/\.bin$/, '.json'));
  if (!j.ok) throw new Error(`${path}: ${j.status}`);
  const parts = ((await j.json()) as string[]).map(l => atob(l));
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) for (let i = 0; i < p.length; i++) out[o++] = p.charCodeAt(i);
  return out.buffer;
}
