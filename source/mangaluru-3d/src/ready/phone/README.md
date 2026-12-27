# Phone start

Run `node scripts/ready.mjs` from the repository root with Node 26.
Use `node scripts/ready.mjs --check` to rebuild in memory and compare.
Commit the output with its sources.

* `files.js` lists the files and their checksums, and records the source fingerprint.
* `traffic.bin` contains parking, lane widths, obstacles, priorities and the
  drivers after 90 ticks. Paths, live object links and collision boxes are
  recreated on load. The simulation continues normally from there.
* `vehicles.bin` contains the first vehicle bodies, seated people, wheels,
  window shells, vector paint and material masks. Shared parts are stored
  once. The browser replays the paint and selects glass by the real alpha.
* `vehicles-road.bin` contains the other variants, fetched as the remaining
  traffic is built. Missing entries go through the normal vehicle factory.
* `town.bin` picks the same distant buildings and records the tree instances
  and random seed after the last tree.
* `streets.bin` and `streets-road.bin` hold the final surface coordinates
  as sparse changes to the indexed solids. A square with different input
  positions, triangles, pieces or board transforms is solved locally.
* `heights.bin` contains the first road grids, the 10 m ground grid
  and the 4 m lamp grid.
  `heights-road.bin` covers the rest of the phone route. Each holds exact
  Float32 samples, including the margin used for normals. Anything off-grid
  still calls the terrain functions.
* `textures.bin` contains colour, normal and roughness maps for pavers,
  sheet metal and bark. The other surfaces run in the existing workers.

Only the phone path asks for these. Failed downloads and mismatched checksums
leave the regular builders available.
