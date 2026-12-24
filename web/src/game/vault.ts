// Answers. This is its own chunk, fetched only when a case is closed without a server.
// With the server running it is never requested: the server holds the coordinates and returns them with the score.
export const VAULT: Record<string, { lat: number; lon: number }> = {
  rovinj: { lat: 45.0823, lon: 13.6349 },
  hongkong: { lat: 22.3066, lon: 114.17 },
  longyearbyen: { lat: 78.2186, lon: 15.6401 },
};
