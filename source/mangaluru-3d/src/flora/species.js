// Plants of the coast as numbers. One entry is one species: matched once to pictures, then grown everywhere with its own small differences.
// All sizes in metres, angles in radians; [a, b] is the range a plant draws from, by its own place, so the same palm always grows the same.
// `seen` says what the numbers were read from. Only shapes, sizes and colours were taken, no picture is stored or used as a texture.
const pano = (id, lat, lon, h, t) => `https://www.google.com/maps/@${lat},${lon},3a,45y,${h}h,${t}t/data=!3m6!1e1!3m4!1s${id}!2e0!7i16384!8i8192`;

export const PALMS = {
  coconut: {
    name: 'Cocos nucifera', common: 'Coconut palm', kannada: 'ತೆಂಗು', tulu: 'ತಾರೆ', // the Tulu word is not checked with a speaker
    leaves: [27, 35], L: [4.1, 5], half: 0.98, pairs: 92, open: [1.3, 0.42], blade: 10, green: [[70, 90], [32, 48], [19, 35]], stalk: 0.17,
    bend: [0.5, 0.95, 1.15], tilt: [0.06, 1.85], fold: [[-0.5, -0.15], [0.25, 0.8], [0.7, 1.35]], // leaflets: the young leaf is a V, the old one a curtain
    trunk: { foot: 0.27, r: 0.155, top: 0.115, rise: 0.9, tone: ['#b5aa99', '#a69c8b', '#c0b7a8'], scar: 8 },
    nuts: { bunches: [3, 6], each: [5, 11], r: 0.115, tone: ['#7f8f3c', '#93963f', '#b08a35', '#a8702c', '#6f8238'] }, fibre: '#8c6a42', dead: [0, 3], spathes: [1, 4],
    seen: [{ at: 'KRR Road, 40 m east', imagery: '2025-05', looked: '2026-12-23', link: pano('iQZl_eJCiOTRT8QO2yqQFg', 12.8758736, 74.8454259, 167, 112), what: 'outline, upright young leaves, old leaves as hanging curtains, orange leaf stalks, bunches in the crown' }],
  },
  areca: {
    name: 'Areca catechu', common: 'Areca palm (betel nut)', kannada: 'ಅಡಿಕೆ', tulu: 'ಕಂಗ್',
    leaves: [9, 12], L: [2, 2.5], half: 0.62, pairs: 30, open: [1.05, 0.3], blade: 26, green: [[82, 98], [36, 52], [17, 32]], stalk: 0.1,
    bend: [0.35, 0.95, 1.35], tilt: [0.1, 1.35], fold: [[-0.35, 0], [-0.1, 0.4], [0.2, 0.8]],
    trunk: { foot: 0.095, r: 0.075, top: 0.062, rise: 0.4, tone: ['#a9aa98', '#9ea18d', '#b3b1a2'], scar: 0, rings: '#ece9dc', gap: [0.16, 0.34] },
    sheath: { L: 0.85, r: 0.085, tone: '#6f8f45' }, nuts: { bunches: [1, 3], each: [14, 26], r: 0.024, tone: ['#c9742a', '#d98b2f', '#7d9140', '#a5a043'], under: true }, dead: [0, 1], spathes: [0, 1],
    seen: [{ at: 'Balamuri, Coorg, Karnataka', imagery: '2024-02', looked: '2026-12-23', link: 'https://commons.wikimedia.org/wiki/File:Areca_Paddy_Mist_Balamuri_Coorg_Feb24_A7C_09428.jpg', what: 'proportions: very thin straight stem, small round crown. Photo by Timothy A. Gonsalves, CC BY-SA 4.0, looked at only' }],
  },
  royal: {
    name: 'Roystonea regia', common: 'Royal palm', leaves: [13, 16], L: [2.9, 3.4], half: 0.62, pairs: 80, open: [1.25, 0.4], blade: 11, green: [[84, 98], [34, 48], [18, 32]], stalk: 0.08,
    bend: [0.45, 0.95, 1.3], tilt: [0.1, 1.5], fold: [[-0.4, 0], [0.1, 0.6], [0.4, 1]], trunk: { foot: 0.26, r: 0.21, top: 0.15, rise: 0.5, tone: ['#cfc7b6', '#d6d0c2'], scar: 0 }, sheath: { L: 1.5, r: 0.16, tone: '#7f9a55' }, dead: [0, 0], spathes: [0, 0], seen: [],
  },
  cane: { // the garden palm in pots and beds, sold as "areca palm" but another plant
    name: 'Dypsis lutescens', common: 'Golden cane palm', leaves: [9, 13], L: [1.2, 1.9], half: 0.4, pairs: 34, open: [1, 0.35], blade: 21, green: [[66, 86], [40, 56], [25, 42]], stalk: 0.22,
    bend: [0.4, 0.9, 1.2], tilt: [0.08, 1.15], fold: [[-0.7, -0.4], [-0.5, -0.1], [-0.2, 0.3]], trunk: { foot: 0.04, r: 0.035, top: 0.03, rise: 0.2, tone: ['#a8a45c', '#8f9a55'], scar: 0 }, dead: [0, 1], spathes: [0, 0], seen: [],
  },
  sealing: { // thin green stems in a clump, a scarlet sleeve under each crown, few stiff leaves that stand up and arch only a little
    name: 'Cyrtostachys renda', common: 'Sealing-wax palm, lipstick palm',
    leaves: [6, 9], L: [1.05, 1.35], half: 0.31, pairs: 23, open: [0.92, 0.36], blade: 25, green: [[94, 112], [40, 54], [20, 34]], stalk: 0.12,
    bend: [0.14, 0.36, 0.62], tilt: [0.1, 0.98], fold: [[-0.55, -0.3], [-0.4, -0.12], [-0.2, 0.1]],
    trunk: { foot: 0.042, r: 0.034, top: 0.029, rise: 0.15, tone: ['#7f9457', '#8b9c62', '#73874f'], scar: 0, rings: '#d3d2b0', gap: [0.13, 0.24] }, sheath: { L: 0.76, r: 0.041, tone: '#c4202b' }, dead: [0, 1], spathes: [0, 0],
    seen: [{ at: 'MG Road, planter of the hotel north of the panelled house', imagery: '2025-05', looked: '2026-12-23', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=MtPNoL9DK-isJXSEC5xUEA&heading=58&pitch=5&fov=60', what: 'clumps along the wall for about 14 m, 3 to 5 m high, stems 5 to 8 cm thick, scarlet sleeve of 0.6 to 0.9 m, stiff leaves of 1 to 1.3 m with 20 to 25 pairs of leaflets' }],
  },
};

// Leafy trees. form: how the crown stands. umbrella: thin wide roof; dome: round and full; column: one stem, short hanging side branches; tiers: one stem, floors of level branches.
// high: metres from ground to top; wide: crown radius for each metre of height; base: where the crown begins, share of the height; fork: height of the first fork, share; limbs: how many leave it;
// tips: ends of branches, each with a bunch of leaves; bunch: [cards, radius, flatness]; card: size of one; twigs: fine twigs at each end, hang: how far they droop; trunk: radius for each metre of height; leaf: how one card is drawn, see card() in tree.js.
export const TREES = {
  rain: {
    name: 'Samanea saman', common: 'Rain tree', kannada: 'ಮಳೆ ಮರ', form: 'umbrella', high: [13, 18], wide: [0.62, 0.78], base: 0.42, fork: [0.15, 0.24], limbs: [4, 6], tips: 150, twigs: 3, bunch: [8, 1.1, 0.3], card: 1.15, trunk: 0.034,
    bark: ['#5a4e44', '#4d443d', '#665a4e'], moss: '#5f6b3c', sprouts: 10, leaf: { shape: 'feather', twigs: 7, pairs: 9, l: 21, w: 9, green: [[84, 104], [36, 52], [27, 44]] }, light: 1.25,
    seen: [{ at: 'MG Road, under the rain trees', imagery: '2025-05', looked: '2026-12-23', link: pano('QXXXvK74z8UqXvAOFORp1Q', 12.8829952, 74.8393962, 285, 108), what: 'short thick trunk, five heavy limbs from one fork that part again and again, dark bark, thin roof of feathery leaves with sky between them, young shoots straight out of the trunk' }],
  },
  gulmohar: {
    name: 'Delonix regia', common: 'Gulmohar', kannada: 'ಕೆಂಪು ತುರಾಯಿ', form: 'umbrella', high: [7, 11], wide: [0.62, 0.85], base: 0.5, fork: [0.2, 0.3], limbs: [3, 5], tips: 96, twigs: 5, hang: 0.32, bunch: [9, 0.95, 0.3], card: 0.95, trunk: 0.027,
    bark: ['#8d8071', '#9a8e80', '#7f7365'], leaf: { shape: 'feather', twigs: 8, pairs: 17, l: 9, w: 3.4, green: [[88, 108], [42, 58], [30, 46]] }, flower: { hue: [2, 14] }, light: 1.2,
    seen: [{ at: 'College Road, above the food stalls', imagery: '2025-05', looked: '2026-12-23', link: pano('Vqnk1ax0iAhOti9aG9SXHg', 12.8720856, 74.8448863, 130, 120), what: 'in May nearly without leaves: long thin twigs that hang at their ends, scattered red-orange flowers, black pods of about 40 cm, a few yellow-green feathered leaves' }],
  },
  copperpod: {
    name: 'Peltophorum pterocarpum', common: 'Copperpod, yellow flame tree', form: 'dome', high: [10, 15], wide: [0.3, 0.4], base: 0.32, fork: [0.2, 0.3], limbs: [3, 5], tips: 86, bunch: [10, 1, 0.5], card: 1.05, trunk: 0.022,
    bark: ['#7b6f63', '#6c6157', '#877b6d'], leaf: { shape: 'feather', twigs: 7, pairs: 14, l: 12, w: 5, green: [[92, 112], [40, 56], [19, 33]] }, flower: { hue: [44, 50] }, light: 1, seen: [],
  },
  mango: {
    name: 'Mangifera indica', common: 'Mango', kannada: 'ಮಾವು', tulu: 'ಕುಕ್ಕು', form: 'dome', high: [9, 15], wide: [0.36, 0.48], base: 0.22, fork: [0.16, 0.24], limbs: [3, 5], tips: 110, bunch: [11, 0.95, 0.72], card: 1.15, trunk: 0.03,
    bark: ['#675c50', '#5b5147', '#73685b'], leaf: { shape: 'rosette', droop: true, stars: 14, n: 9, l: 104, w: 15, green: [[80, 104], [34, 50], [16, 32]], young: [[34, 58], [34, 44], 0.05] }, light: 0.95, seen: [],
  },
  jackfruit: {
    name: 'Artocarpus heterophyllus', common: 'Jackfruit', kannada: 'ಹಲಸು', tulu: 'ಪೆಲಕಾಯಿ', form: 'dome', high: [9, 14], wide: [0.26, 0.36], base: 0.2, fork: [0.24, 0.36], limbs: [3, 4], tips: 74, bunch: [11, 0.85, 0.8], card: 0.95, trunk: 0.026,
    bark: ['#6d6052', '#5f5448', '#7a6e60'], leaf: { shape: 'rosette', stars: 16, n: 7, l: 60, w: 24, green: [[88, 108], [40, 56], [15, 29]], young: [[56, 70], [50, 60], 0.05] }, light: 0.9, seen: [],
  },
  mast: {
    name: 'Monoon longifolium', common: 'Mast tree, false ashoka', form: 'column', high: [8, 14], wide: [0.1, 0.14], base: 0.07, fork: [0.9, 0.9], limbs: [1, 1], tips: 130, bunch: [5, 0.42, 1.1], card: 0.85, trunk: 0.013,
    bark: ['#80766a', '#746a5f'], leaf: { shape: 'hanging', n: 46, l: 128, w: 12, green: [[90, 112], [38, 54], [17, 33]], young: [[70, 84], [50, 62], 0.1] }, light: 1, seen: [],
  },
  badam: {
    name: 'Terminalia catappa', common: 'Indian almond, badam', form: 'tiers', high: [7, 13], wide: [0.36, 0.5], base: 0.28, fork: [0.95, 0.95], limbs: [1, 1], tips: 66, tiers: [4, 6], bunch: [8, 0.75, 0.35], card: 1.1, trunk: 0.02,
    bark: ['#7c7165', '#6d6358'], leaf: { shape: 'rosette', stars: 6, n: 10, l: 92, w: 27, green: [[84, 100], [40, 56], [24, 40]], young: [[2, 26], [58, 70], 0.07] }, light: 1.1, seen: [],
  },
  /** A leafy tree whose kind no picture settles: plain pointed leaves of 8 to 12 cm along the twigs. Not a species; whoever plants it leaves the species open. */
  leafy: {
    name: '', common: 'Leafy tree, species open', form: 'dome', high: [6, 14], wide: [0.3, 0.46], base: 0.24, fork: [0.18, 0.3], limbs: [3, 5], tips: 92, bunch: [12, 0.95, 0.75], card: 0.92, trunk: 0.024,
    bark: ['#73685b', '#665b50', '#80746a'], leaf: { shape: 'sprig', twigs: 10, pairs: 7, l: 50, w: 24, green: [[80, 104], [36, 52], [18, 33]], young: [[58, 72], [48, 58], 0.05] }, light: 1.08,
    seen: [{ at: 'Lane past Mathais Mullers Court, trees on the bank', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=xIwZ1bU_SYKdPCr3V21_Lw&heading=356&pitch=7&fov=90', what: 'only the size of the leaves against the tree and how loose the crown is' }],
  },
  /** Mango trees seen from a few metres: narrow leaves of 10 to 14 cm along the twigs, a dense dome nearly down to the ground. */
  mangofine: {
    name: 'Mangifera indica', common: 'Mango', form: 'dome', high: [6, 13], wide: [0.4, 0.55], base: 0.14, fork: [0.14, 0.22], limbs: [3, 5], tips: 120, bunch: [13, 0.95, 0.72], card: 0.98, trunk: 0.028,
    bark: ['#675c50', '#5b5147', '#73685b'], leaf: { shape: 'sprig', twigs: 11, pairs: 8, l: 74, w: 17, green: [[82, 104], [36, 50], [15, 29]], young: [[36, 58], [36, 46], 0.05] }, light: 1.05,
    seen: [{ at: 'Lane past Mathais Mullers Court, over the garden wall', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=JukHMrNliDzvQ3qxqd1ERg&heading=157&pitch=7&fov=90', what: 'long narrow leaves in loose bunches, dark; the crown closed and round, one hardly looks through' }],
  },
  /** The upright fig before Mathais Mullers Court: many stems from the ground, small dark hanging leaves. */
  fig: {
    name: 'Ficus', common: 'Small-leaved fig, weeping fig is likely', form: 'column', high: [6, 12], wide: [0.16, 0.24], base: 0.05, fork: [0.9, 0.9], limbs: [1, 1], tips: 210, blunt: 1.15, twigs: 2, hang: 0.35, bunch: [11, 0.6, 1], card: 0.62, trunk: 0.012,
    bark: ['#8a7a68', '#7d6d5c'], leaf: { shape: 'sprig', twigs: 13, pairs: 5, l: 52, w: 25, green: [[88, 110], [34, 48], [15, 28]] }, light: 1.2,
    seen: [{ at: 'Before Mathais Mullers Court', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=uNmymWVi-6lcK9jwhwZxSA&heading=330&pitch=45&fov=90', what: 'tall and narrow with several pointed tops, leaves about 6 cm, dark and shining, hanging twigs, leaves nearly down to the ground' }],
  },
  /** Young Indian almonds that stand at the edge of a road: the big blunt leaves hang in tufts, hardly one is red in May. */
  badamroad: {
    name: 'Terminalia catappa', common: 'Indian almond, badam', form: 'dome', high: [6, 11], wide: [0.42, 0.56], base: 0.3, fork: [0.3, 0.4], limbs: [3, 5], tips: 84, bunch: [10, 0.85, 0.6], card: 1.05, trunk: 0.024,
    bark: ['#8d8375', '#7f7568', '#9a9082'], leaf: { shape: 'sprig', twigs: 6, pairs: 3, l: 104, w: 56, green: [[84, 104], [36, 52], [19, 35]], young: [[20, 40], [56, 66], 0.015] }, light: 1.3,
    seen: [{ at: 'Anegundi Road, before the white flats', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=TPWbEl3nsJjLfYCcBi814Q&heading=25&pitch=7&fov=90', what: 'leaves of 20 to 25 cm, widest near their end, hanging in tufts; pale spotted trunk; no red leaves but one or two' }],
  },
  breadfruit: {
    name: 'Artocarpus altilis', common: 'Breadfruit', form: 'dome', high: [8, 14], wide: [0.34, 0.5], base: 0.28, fork: [0.24, 0.36], limbs: [3, 5], tips: 58, bunch: [10, 1.05, 0.7], card: 1.05, trunk: 0.024,
    bark: ['#7d7264', '#6f6558'], leaf: { shape: 'sprig', twigs: 5, pairs: 2, l: 178, w: 116, lobes: 5, green: [[86, 106], [40, 54], [16, 30]] }, light: 1,
    seen: [{ at: 'Anegundi Road, by the stream bridge', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=1JQ2O9maiHAgGluOpDO-HQ&heading=98&pitch=7&fov=90', what: 'dark leaves of about half a metre, cut into pointed lobes, spreading in tufts' }],
  },
  /** Only for its flowers: the shrub over an old wall. */
  bougainvillea: {
    name: 'Bougainvillea', common: 'Bougainvillea', form: 'umbrella', high: [2, 4], wide: [0.7, 0.9], base: 0.2, fork: [0.1, 0.2], limbs: [4, 6], tips: 90, twigs: 2, hang: 0.5, bunch: [6, 0.45, 0.7], card: 0.85, trunk: 0.014,
    bark: ['#7f7060', '#8d7d6c'], leaf: { shape: 'sprig', twigs: 9, pairs: 5, l: 50, w: 30, green: [[84, 104], [38, 52], [20, 36]] }, flower: { hue: [308, 318] }, light: 1.1,
    seen: [{ at: 'Anegundi Road, over the old laterite wall', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=vuZy9pVZJiyTDruFomUigA&heading=15&pitch=7&fov=90', what: 'magenta bracts in long bunches at the ends of hanging twigs' }],
  },
  /** The row on the footpath by the school: long leaflets that hang, yellow-green when young; nobody could name it from the pictures. */
  hangingleaf: {
    name: '', common: 'Tree with long hanging leaflets, species open', form: 'dome', high: [9, 15], wide: [0.4, 0.52], base: 0.16, fork: [0.16, 0.26], limbs: [3, 5], tips: 130, bunch: [12, 1, 0.7], card: 1.05, trunk: 0.022,
    bark: ['#5d5248', '#4f463e', '#6b5f53'], leaf: { shape: 'sprig', twigs: 9, pairs: 8, l: 86, w: 21, green: [[68, 92], [42, 56], [24, 38]], young: [[56, 68], [52, 62], 0.22] }, light: 1.3,
    seen: [{ at: 'Bejai Kavoor Road, footpath along the school', imagery: '2025-05', looked: '2026-12-29', link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=VgfdRprz7OGsdAHRgTYKQg&heading=90&pitch=7&fov=90', what: 'closed crowns side by side down to 3 m, long pointed leaflets hanging in tiers, the outer ones yellow-green' }],
  },
};
