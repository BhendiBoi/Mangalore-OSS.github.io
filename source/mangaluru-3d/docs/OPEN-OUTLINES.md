# House outlines from open data, for the distant town

Behind the streets that were built by hand stands a distant town (`src/data/town.far.js`). Some of its houses have an outline from OpenStreetMap (`map`). The rest are made up, so that built-up land is not empty (`filled`). This paper says how outlines from open data may take the place of the made-up ones.

## Rules

1. **Only the estimated part.** Outlines from open data replace `filled` houses and nothing else. A street built by hand always wins, and so does an outline from OpenStreetMap that is there already.
2. **Every house says where it comes from.** No source, no house.
3. **Both versions stay.** A switch changes between the made-up houses and the outlines from open data. Neither is deleted. What stands today stays the first view until the owner has seen both and decides.
4. **Never called real or measured.** An outline read from a satellite picture by a program is `estimated`; one drawn by people in OpenStreetMap is `mapped`. Walls, windows, colours and roofs cannot be known from it: they stay plain or are marked as invented.
5. **Not in the dataset of the real city,** nor in its counts or its share of finished streets. It is a layer of its own.
6. **Reliable and free to use.** The licence allows giving the data on, also for commercial use, and is named with the data.

## Sources

| Source | What it gives | Licence | What to know |
| --- | --- | --- | --- |
| [Google Open Buildings v3](https://sites.research.google/gr/open-buildings/) | outline, size, confidence 0.65 to 1 | CC BY 4.0 or ODbL | found by a program in satellite pictures, May 2023; India is covered. Pictures can be years old; touching houses run together, small ones are missed. No heights, and no number of its own for a house, only a Plus Code |
| [Google Open Buildings 2.5D Temporal](https://sites.research.google/gr/open-buildings/temporal/) | height for each year, 2016 to 2023 | CC BY 4.0 or ODbL | about 4 m sharp. Mean height error 1.5 m, but tested only in North America, Europe and Japan, so unknown for Mangaluru |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | outline, sometimes floors and name | ODbL | drawn by people; in use already |

Looked at on 27 December 2026. Another source has to be agreed in an issue first. **Not used:** land plots of K-GIS, also not as evidence, because their terms rule out commercial use.

## What is written down

For the whole set: source with version, licence, day of the download, area, the method and its version with a link to the scripts, and the numbers of the test.

For each house:

| Field | Meaning |
| --- | --- |
| `id` | short name, the same for good |
| `outline` | `[longitude, latitude]`, 7 places |
| `source` | `google-open-buildings-v3` or `openstreetmap` |
| `source_ref` | Plus Code, or the OpenStreetMap id |
| `confidence` | as the source gives it; empty where it gives none |
| `height_m`, `height_source`, `height_year` | empty where unknown; never a guess without saying so |
| `basis_outline`, `basis_height` | `mapped` or `estimated` |
| `changed` | what the method did to it: `moved`, `split`, `joined`, `straightened` |

The data lies in a file of its own with its own licence beside it, apart from the MIT code, and is named in `THIRD-PARTY.md`.

## Before it goes in

- Small steps, one pull request each: first the sources and the method, then one small part of the distant town, then the rest.
- For the small part: pictures before and after from the same spots, how many made-up houses go and how many outlines come, and at least 50 outlines held against roofs traced by hand that the method has not seen.
- `check-town` and `check-cost` pass; the first view on a phone does not load more than before.
- No house stands in a road, in the water, in another house or in a street built by hand.
