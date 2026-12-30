// Footpaths and forecourt on the north side of KRR Road opposite the ITI. a = kerb, b = far edge, h = height over the ground. The model draws them (court.krrnorth.js), and `paves` in court.data.js makes them something one walks on.
// Read off the ground of Street View positions gsQ_kNwNPLzdcgo_QQP28Q, tO-K0_NZpPCkkBw8heiDIQ, cuPXbnNAZnIojjMIhKZu2A and 4ddwhLsGY8BXAviVUFNJTQ, May 2025.
export const PAVED_NORTH = {
  walk: { a: [[-137.4, 5.7], [-131, 5], [-125.9, 4.9], [-120.6, 4.8]], b: [[-137.2, 7.7], [-130.5, 6.9], [-125.4, 6.9], [-120.6, 6.7]], h: 0.13 },
  yard: { a: [[-137.2, 7.7], [-130.5, 6.9], [-125.4, 6.9], [-120.6, 6.7]], b: [[-138, 13.6], [-133.6, 14.2], [-125.4, 13.2], [-116, 11.8]], h: 0.12 },
  site: { a: [[-114.4, 3], [-110.1, 3.1], [-104.4, 3], [-97, 2.8]], b: [[-114.4, 5], [-110.1, 4.9], [-104.4, 4.8], [-97, 4.7]], h: 0.05 }, // level with the road since it was laid anew, films of September and October 2026
  front: { a: [[-114.4, 5], [-110.1, 4.9], [-104.4, 4.8], [-97, 4.7]], b: [[-112.7, 12], [-109, 11.9], [-104, 11.8], [-97.2, 11.7]], h: 0.06 },
  gate: { a: [[-96.8, 2.9], [-90.4, 3.1]], b: [[-96.8, 9.6], [-90.4, 9.6]], h: 0.04 },
  house: { a: [[-86.2, 3], [-82.2, 3.55], [-76.1, 4.2], [-73, 4.5]], b: [[-86, 4.6], [-82.2, 5.05], [-76.1, 5.8], [-73, 6]], h: 0.14 },
};
