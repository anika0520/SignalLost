// Geodesy and solar geometry used by scoring, the map and the analyzer.
const R = Math.PI / 180;
/** WGS-84 inverse geodesic (Vincenty), metres. Falls back to haversine near antipodes. */
export function geodesic(la1: number, lo1: number, la2: number, lo2: number): number {
  const a = 6378137,
    f = 1 / 298.257223563,
    b = a * (1 - f),
    L = (lo2 - lo1) * R,
    U1 = Math.atan((1 - f) * Math.tan(la1 * R)),
    U2 = Math.atan((1 - f) * Math.tan(la2 * R));
  const s1 = Math.sin(U1),
    c1 = Math.cos(U1),
    s2 = Math.sin(U2),
    c2 = Math.cos(U2);
  let l = L;
  for (let i = 0; i < 100; i++) {
    const sl = Math.sin(l),
      cl = Math.cos(l),
      ss = Math.hypot(c2 * sl, c1 * s2 - s1 * c2 * cl);
    if (ss === 0) return 0;
    const cs = s1 * s2 + c1 * c2 * cl,
      sg = Math.atan2(ss, cs),
      sa = (c1 * c2 * sl) / ss,
      ca = 1 - sa * sa,
      cm = ca ? cs - (2 * s1 * s2) / ca : 0,
      C = (f / 16) * ca * (4 + f * (4 - 3 * ca)),
      p = l;
    l = L + (1 - C) * f * sa * (sg + C * ss * (cm + C * cs * (-1 + 2 * cm * cm)));
    if (Math.abs(l - p) < 1e-12) {
      const u = (ca * (a * a - b * b)) / (b * b),
        A = 1 + (u / 16384) * (4096 + u * (-768 + u * (320 - 175 * u))),
        B = (u / 1024) * (256 + u * (-128 + u * (74 - 47 * u))),
        d = B * ss * (cm + (B / 4) * (cs * (-1 + 2 * cm * cm) - (B / 6) * cm * (-3 + 4 * ss * ss) * (-3 + 4 * cm * cm)));
      return b * A * (sg - d);
    }
  }
  const h = Math.sin(((la2 - la1) * R) / 2) ** 2 + Math.cos(la1 * R) * Math.cos(la2 * R) * Math.sin(((lo2 - lo1) * R) / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
}
export function solarDeclination(date: Date) {
  const n = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const g = (357.529 + 0.98560028 * n) * R,
    q = 280.459 + 0.98564736 * n,
    l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R;
  return Math.asin(Math.sin(23.439 * R) * Math.sin(l)) / R;
}
/** sun elevation and azimuth, degrees */
export function sun(lat: number, lon: number, date: Date) {
  const n = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const g = (357.529 + 0.98560028 * n) * R,
    q = 280.459 + 0.98564736 * n,
    l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R,
    e = 23.439 * R;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)),
    d = Math.asin(Math.sin(e) * Math.sin(l));
  const gm = (18.697374558 + 24.06570982441908 * n) * 15;
  const H = (gm + lon) * R - ra;
  const el = Math.asin(Math.sin(lat * R) * Math.sin(d) + Math.cos(lat * R) * Math.cos(d) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H), Math.tan(d) * Math.cos(lat * R) - Math.sin(lat * R) * Math.cos(H));
  return { el: el / R, az: (((az / R) % 360) + 360) % 360 };
}
export function dayLength(lat: number, date: Date) {
  const d = solarDeclination(date) * R,
    x = (Math.sin(-0.833 * R) - Math.sin(lat * R) * Math.sin(d)) / (Math.cos(lat * R) * Math.cos(d));
  return x >= 1 ? 0 : x <= -1 ? 24 : (2 * Math.acos(x)) / R / 15;
}
export const fmtLL = (lat: number, lon: number, p = 4) =>
  `${Math.abs(lat).toFixed(p)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(p)}° ${lon >= 0 ? 'E' : 'W'}`;
export const fmtKm = (m: number) =>
  m < 1000 ? `${Math.round(m)} m` : m < 1e4 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m / 1000).toLocaleString('en-US')} km`;
export const fmtTime = (s: number) => {
  s = Math.max(0, Math.round(s));
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
};
