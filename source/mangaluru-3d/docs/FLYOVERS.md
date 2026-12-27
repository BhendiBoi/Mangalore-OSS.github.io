# Flyovers, bridges and ramps

A flyover is a road. It has a line, a width, lanes and a surface like every other road, and one drives and walks on it. Only two things are different: it lies above something else, and it says so. The same rules hold for a bridge over a river or a railway.

## How it is written down

It stands in the layer `roads` of the place, next to the road on the ground. A new piece begins where a ramp turns into a bridge.

| Property | What to write |
| --- | --- |
| `level` | `0` on the ground (this is what counts when nothing is written), `1` for the first road above it, `2` for one above that. The ramp has the level of the bridge it leads to |
| `structure` | `ramp` between two walls or on a bank of earth, `bridge` on piers or over water |
| `name` | the road and what it is: `NH 66, Surathkal flyover`. This is the name on the map |
| `line_heights_m` | the height of the **road surface one drives on**, never of the ground below it |
| `clearance_m` | free height between the ground and the lowest edge of the bridge, at its lowest place; only for `bridge` |
| `basis_clearance` | `measured`, `mapped` or `estimated` |
| `width_left_m`, `width_right_m`, `surface`, `lanes`, `median` | as for every road; measured between the parapets |
| `oneway` | `yes` when it is driven only in the direction of the line, from its first point to its last. A flyover that carries one carriageway is drawn the way its traffic goes |

What stands on the flyover says `on: <code_id of the road>`, so that it stands up there and not on the ground below. Its height counts from the road of the flyover. So far street lights can say it. Boards and road marks cannot yet: the model draws them.

A pier is a wall of `concrete` under the bridge, drawn across it with its `thickness_m`. It stops whoever comes from below.

## Rules

1. **It joins without a step.** At the foot, the end of the ramp and the road on the ground meet within 0.3 m across and 3 cm in height, with the same direction.
2. **The ground stays the ground.** A road with `level` 1 or more never lifts, flattens or colours the land under it. The street below is written down on its own, with its own heights.
3. **One set of heights.** The model of the flyover (deck, parapets, walls, piers) reads the heights and widths of the road. It has no table of its own, so wheels and model can never differ.
4. **Edges are closed.** Parapets and railings along both sides; nobody drives or falls off. The walls of the ramp and the piers stop whoever comes from below.
5. **Where am I?** Whoever comes over the ramp is on the flyover, whoever comes along the ground is under it. The surface that counts is the highest one that is not more than 0.6 m above the feet or wheels.
6. **Below it is a place too.** Road, parking, stalls, dividers and the lower side of the bridge are built like any street. It is darker there, and in the rain it stays dry.
7. **Real ones only.** In the real street stands only what stands there today, as wide as it is. A flyover that is planned or wished for belongs to the imagined street and says so.
8. **Steep?** More than 8 m of climb in 100 m is most likely a mistake in reading. Look again.

## Measuring it

- Street View drives on the flyover **and** beside it. Take both: the altitude in the address (the number before `a`) on the deck and on the ground below, every 20 to 30 m, and at the foot, the first pier and the highest place.
- Heights from Street View are `estimated`. Two positions that agree make a width or a clearance `measured`. A board with the permitted height is a good source for the clearance.
- Look from on top, from both sides and from below: parapet, expansion joints, drain pipes, stains, how many piers and how far apart, what is painted on them.
- Write down link and date for each, as everywhere.

## On the map

A flyover is drawn above the street it crosses, with its name. Where both can be entered, the card asks which one: on the flyover, or under it.

## Checks

`node scripts/check-flyover.mjs` (about a minute, part of `check-site.mjs`) looks at every road with a level: feet without a step, no gap between two pieces, slope, clearance, the ground below unchanged, every kind of vehicle up, over and down again in each lane that is allowed, one person on foot, vehicles below unhindered, and nobody through a parapet or a wall.
