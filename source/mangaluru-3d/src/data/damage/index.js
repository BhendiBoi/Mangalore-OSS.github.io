// Damage to roads and footpaths: what was seen or reported, where, and when. Real observations, never invented ones: they feed the layers of the 3D map, the dataset and the hard mode of the race.
// One file for each stretch, so that nobody writes over somebody else. Form: schemas/road-damage.schema.json. Check: node scripts/check-damage.mjs
// A picture shows one day. A hole may have been patched since, or a new one may have opened, so every record keeps its date.
import { toMetres } from '../../geo.js';
import route from './route.json' with { type: 'json' };
import jyoti from './jyoti.json' with { type: 'json' };
import hill from './hill.json' with { type: 'json' };
import mgroad from './mgroad.json' with { type: 'json' };
import maidan from './statebank-maidan.json' with { type: 'json' };
import balmatta from './balmatta.json' with { type: 'json' };
import market from './statebank-market.json' with { type: 'json' };
import hampankatta from './hampankatta.json' with { type: 'json' };
import clocktower from './clocktower.json' with { type: 'json' };
import campus from './campus.json' with { type: 'json' };
import reported from './mangalore-potholes.json' with { type: 'json' };
import balmattacross from './balmattacross.json' with { type: 'json' };
import milagres from './milagres.json' with { type: 'json' };
import theresa from './theresa.json' with { type: 'json' };
import bejaikapikad from './bejaikapikad.json' with { type: 'json' };
import kapikadroad from './kapikadroad.json' with { type: 'json' };
import lalbaghbejai from './lalbaghbejai.json' with { type: 'json' };
import bejaikavoor from './bejaikavoor.json' with { type: 'json' };
import bejaijunction from './bejaijunction.json' with { type: 'json' };
import honnakatte from './honnakatte.json' with { type: 'json' };
import stationroad from './stationroad.json' with { type: 'json' };
import kapikadnorth from './kapikadnorth.json' with { type: 'json' };
import honnakattenorth from './honnakattenorth.json' with { type: 'json' };
import hosabettu from './hosabettu.json' with { type: 'json' };
import regentpark from './regentpark.json' with { type: 'json' };
import iddya from './iddya.json' with { type: 'json' };
import surathkal from './surathkal.json' with { type: 'json' };
import carstreetcross from './carstreetcross.json' with { type: 'json' };
import carstreetnorth from './carstreetnorth.json' with { type: 'json' };
import surathkalnorth from './surathkalnorth.json' with { type: 'json' };
import subhashitanagar from './subhashitanagar.json' with { type: 'json' };
import thadambail from './thadambail.json' with { type: 'json' };
import munchur from './munchur.json' with { type: 'json' };
import nitkhostels from './nitkhostels.json' with { type: 'json' };
import srinivasnagar from './srinivasnagar.json' with { type: 'json' };
import munchurroad from './munchurroad.json' with { type: 'json' };
import beachroad from './beachroad.json' with { type: 'json' };
import subhashitaroad from './subhashitaroad.json' with { type: 'json' };
import fieldroad from './fieldroad.json' with { type: 'json' };
/** All records, with e and n in metres added (and to: the other end, for a stretch). reported: from the list kept by the Mangalore Potholes project. */
export const DAMAGE = [route, jyoti, hill, mgroad, maidan, market, hampankatta, clocktower, campus, balmatta, balmattacross, milagres, bejaikapikad, kapikadroad, lalbaghbejai, bejaikavoor, bejaijunction, theresa, honnakatte, stationroad, kapikadnorth, honnakattenorth, hosabettu, regentpark, iddya, surathkal, surathkalnorth, carstreetcross, carstreetnorth, reported, subhashitanagar, thadambail, munchur, nitkhostels, srinivasnagar, munchurroad, beachroad, subhashitaroad, fieldroad].flat().map((d) => { const [e, n] = toMetres(d.lon, d.lat); return { ...d, e, n, ...(d.to && { to: toMetres(...d.to) }) }; });
