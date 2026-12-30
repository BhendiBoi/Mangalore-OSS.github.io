# Plants: as serious as buildings

Trees, palms, bushes and undergrowth are part of the record of the city. Which kinds grow where is worth knowing by itself, so every plant that can be told apart is written down with its kind, and with how sure we are.

How many of each kind there are, and where: `node scripts/query.mjs species`. It reads the property, the note and the plant a tree is drawn as (`src/query/`), so write the kind plainly in the note: "Mango behind the gate", or "perhaps a mango" if the picture leaves it open.

## The way to work

1. **Look first.** Street View shows most plants of a street: coconut palms over the walls, rain trees, mango, bougainvillea. Go through the pictures of your stretch once only for the plants. Note the link and the date, as for a building.
2. **Name it.** Leaf, bark, outline, fruit and flower together. If the picture does not settle it, write the group (`broad`, `fine`) and leave the species empty. A wrong name is worse than none.
3. **Is the species already there?** Look in `src/flora/species.js`. If yes, use it: place, height, lean. Do not write another palm or bush of your own.
4. **If not, match it once.** Take the best picture, write the species as numbers (below), and compare the picture and the model from the same side in `plants.html` until nothing big differs. From then on it grows everywhere.
5. **Place it.** Trees one by one where the picture shows them one by one: position, height, crown. Beds, hedges and wild ground as an area with kinds and how thick they stand.
6. **Compare in the street**, from the spot of the picture, with the same heading and field of view: outline against the sky, how much one sees through, colour, what stands below it.

A place is not finished before its plants have been compared, just like its fronts.

## A species is a set of numbers

`src/flora/species.js` holds one entry for each species: ranges for the length and number of leaves, how they bend and hang, stem, fruit, colours, names, and in `seen` the pictures it was matched to. Each plant takes its own values out of these ranges, by the place it stands on. So no two are alike, and the same plant looks the same on every visit.

| Species | In code | Tell it by |
| --- | --- | --- |
| Coconut palm, *Cocos nucifera* | `coconut` | leaves of 4 to 5 m, the old ones hang like curtains; stem swollen at the foot, mostly leaning; nuts in the crown |
| Fan palm, species open | `fan` | pleated fans with split hanging tips. Height goes to the crown base, length includes the stalk |
| Feather palm, species open | `feather` | long divided blades, no fruit assumed |
| Areca palm, *Areca catechu* | `areca` | very thin straight stem with white rings, smooth green sheath, small crown of about ten leaves, nuts below the sheath |
| Royal palm, *Roystonea regia* | `royal` | thick pale stem like a column, long green sheath |
| Golden cane palm, *Dypsis lutescens* | `cane` | many thin yellowish stems from one foot, in beds and pots. Sold as "areca", but another plant |
| Brush palm on the divider of Balmatta Road, **species not settled** | `brush`, `brush2` (`src/places/clocktower.palm.js`) | about 5 m, smooth grey stem, leaves full like a brush because the leaflets stand out all round the stalk. Foxtail palm, *Wodyetia bifurcata*, is possible; it is not areca. Needs a near picture of one leaf and of the fruit (Street View `vUR5OoydQYd07JlPLheK_w`, heading 300, May 2025) |
| The same palm as it stands on the divider from Hampankatta to the clock tower, **species not settled** | `brushlow`, `brushlow2` (`lowpalm` in `src/places/clocktower.palm.js`) | short and thick, 3 to 3.5 m in all, dense drooping crown, leaves only 1.3 m long (s19, lines 6 and 7) |
| Sealing-wax palm, *Cyrtostachys renda* | `sealing` | scarlet sleeves under the crowns, a clump of thin ringed stems, stiff upright leaves. In the planter of the hotel on MG Road |

**Kinds to look for along these streets.** General knowledge, to help naming from a picture; it is not a record that they stand here.

| Kind | Tell it by |
| --- | --- |
| Rain tree, *Samanea saman* | very wide flat umbrella crown, wider than high, over half a road; fine divided leaves that fold in the evening; thick low branches |
| Peepal, *Ficus religiosa* | `peepal` has heart-shaped leaves with a long drawn tip that tremble; pale trunk with ribs; often a platform round its foot |
| Banyan, *Ficus benghalensis* | roots hanging from the branches down to pillars; big oval leathery leaves |
| Other open identifications | `plume` for one rosette of divided leaves, `pinnate` for a branching tree with fine paired leaflets, `longleaf` for hanging tufts, `flush` for copper new growth and `crapewild` for upright purple flower clusters and opposite leaves. Keep the species field empty |
| Mango, *Mangifera indica* | dense dark round dome; long narrow leaves in bunches, new ones reddish or yellow-green |
| Jackfruit, *Artocarpus heterophyllus* | dark glossy dense crown; large fruit straight from the trunk |
| Indian almond (badam), *Terminalia catappa* | branches in flat storeys; big leaves, some turning red |
| Gulmohar, *Delonix regia* | flat light crown, feathery leaves, red flowers from about April to June, long woody pods |
| Copperpod, *Peltophorum pterocarpum* | feathery leaves, upright yellow flowers, flat copper-brown pods |
| Mast tree (false ashoka), *Monoon longifolium* | narrow column, long hanging leaves with waved edges. Old and uncut it is up to 6 m wide, ragged, with leaves down to 2 m: `mastfull` (`src/places/clocktower.trees.js`), and `mastspray`, heavier, with hanging sprays (`src/flora/species.js`). `mangofull` and `badamfull` are the denser mango and badam of Police Lane |
| Pongam, *Pongamia pinnata* | round crown, shining leaves in fives to sevens, small flat pods |
| Neem, *Azadirachta indica* | leaves divided into toothed sickle-shaped leaflets, light airy crown |
| Tamarind, *Tamarindus indica* | dense round crown of very small leaflets, brown curved pods |
| Frangipani, *Plumeria* | thick blunt branches, leaves in tufts at their ends |
| Breadfruit, *Artocarpus altilis* | very large dark leaves, cut deep into pointed lobes. On Anegundi Road by the stream bridge (Street View `1JQ2O9maiHAgGluOpDO-HQ`, heading 98, May 2025); `breadfruit` in `species.js` |
| Queen's crape myrtle, *Lagerstroemia speciosa* | large oval leaves in two rows, upright bunches of mauve crinkled flowers above the crown, woody round capsules. Rows beside the Kuntikan flyover (Street View `OLR2yz8pgOBG_Ih00gQyqg`, heading 230, May 2025); `crape` in `species.js` |
| Golden shower, *Cassia fistula* | yellow flowers in long hanging bunches, few pairs of large leaflets, long round black pods. At the red wall beside the Kuntikan flyover (Street View `V76pKzXFbt_j2iMDBQLL_w`, heading 50, May 2025); `goldenshower` in `species.js` |
| Teak, *Tectona grandis* | very large rough leaves standing up in pairs, straight pale stem. Young, on the lane past Mathais Mullers Court |
| Papaya, *Carica papaya* | `papaya` has a pale unbranched stem with leaf scars, deeply lobed leaves on long stalks in a single rosette at the top (Police Lane, t13 and t20, June 2025) |
| Banana group, *Musa* | `banana` has arched split paddles and a rolled centre. Draw each visible growing point of a clump separately |

In a place: `P.palm(e, n, height, [lean e, lean n], leafLength, leaves, 'areca')`, or `P.grow('areca', e, n, size)`. For a clump use `P.palms.add('cane', ...)` several times.

Use `P.plant('papaya', e, n, 4.6, { W: 1.35, lean: [.03, .17] })` for one rosette. For a branching tree, `fit: true` reserves some of the recorded crown radius for the leaves beyond the twig tips. For a mature mast with two leaders, `split` gives the sideways offset of each leader in metres. The default is one leader.

## What stays a model of its own

Some trees are landmarks: the banyan at the foot of Court Road with its hanging roots. Such a tree is built once, from many pictures, as its own thing. It is not a set of ranges.

## Green that only fills

Where a picture shows closed green behind the plants that can be told apart, a place may fill the ground: `filling` names a function of its models that lists made-up plants, each with its own `draw`; `turf` gives outlines where grass and fallen leaves cover the earth. Such plants are in no list and no record, and get no species. See `src/places/kapikadhill/green.js`. Plants far from every road take fewer leaves and no fruit.

## Leaves with a shape of their own

At the level full a tree given `blades: true` (in `P.plant`, or on the tree's record in a place that hands its trees to `own()` of `jyoti.trees.js`) carries leaves that are cut out as geometry instead of painted on cards: `src/flora/blades.js` makes one bunch per species from the numbers of its `leaf` card. Use it where a viewer walks under the tree. A darker card or two stay inside the crown and close it. Phones, the middle level and the far version keep the cards.

`P.cards('sod' | 'weed' | 'seedling', list)` draws grass, low weeds and flat rosettes the same way, one unit high with the foot at y = 0.

Cost: 30 to 140 triangles a bunch, 70,000 to 350,000 a tree. Only trees whose crown is within 24 m of the viewer are drawn so; further off, and in every shadow, the cards of the same tree take their place (`byDistance` in `src/flora/tree.js`). Not for every tree of a district.

## Undergrowth, low shrubs and grasses

`src/flora/under.js` draws small plants with leaves of real shape: every blade bends along its rib and is folded a little. `underBed(level)` collects them (`add(kind, x, y, z, size)`) and draws them in squares, finer ones near the viewer; phones get painted cards of the same plants (`pressed(renderer)`). `src/flora/ashoka.js` and `src/flora/rhizophora.js` make one tree each.

First used in an **imagined** place, the garden of the water metro at Sultan Battery. They are in no list of real plants and in no record. Shapes and sizes follow botanical descriptions; **no picture was compared yet**, so compare before using one in a real street.

| Kind in the code | Plant |
| --- | --- |
| ear | elephant ear, *Colocasia esculenta* |
| nest, fern, treefern | bird's-nest fern *Asplenium nidus*, sword fern *Nephrolepis cordifolia*, giant tree fern *Alsophila gigantea* |
| ginger, lily | crepe ginger *Hellenia speciosa*, beach spider lily *Hymenocallis littoralis* |
| cover | spike moss, *Selaginella*, species left open |
| veil | curtain creeper, *Tarlmounia elliptica* |
| ixora, nandi, nithya, barleria | *Ixora coccinea*, *Tabernaemontana divaricata*, *Catharanthus roseus*, *Barleria prionitis* |
| goatfoot, turf | goat's foot creeper, *Ipomoea pes-caprae*; Bermuda grass, *Cynodon dactylon* |
| lemongrass, vetiver, reed | *Cymbopogon citratus*, *Chrysopogon zizanioides*, halfa grass *Desmostachya bipinnata* |
| `ashoka()` | sita ashoka, *Saraca asoca* |
| `mangrove()` | red mangrove, *Rhizophora mucronata* |

## Costs

- A coconut palm near the viewer has about 4,000 triangles, an areca about 2,500. Far away the light version takes over.
- Leaves of one part are drawn together. Never add a mesh for a single plant.
- Phones keep the plain palms and get no extra plants.
- Random numbers for a plant come from `own(e, n)` in `src/flora/palm.js`, not from the shared row: a better plant must not move anything else.
