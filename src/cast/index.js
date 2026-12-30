import alien from 'madness-classics/characters/alien';
import archaeologist from 'madness-classics/characters/archaeologist';
import beerguy from 'madness-classics/characters/beerguy';
import blader from 'madness-classics/characters/blader';
import bouncer from 'madness-classics/characters/bouncer';
import cabbie from 'madness-classics/characters/cabbie';
import corgi from 'madness-classics/characters/corgi';
import coroner from 'madness-classics/characters/coroner';
import cowboy from 'madness-classics/characters/cowboy';
import critic from 'madness-classics/characters/critic';
import cultist from 'madness-classics/characters/cultist';
import cyclist from 'madness-classics/characters/cyclist';
import crossingguard from 'madness-classics/characters/crossingguard';
import dj from 'madness-classics/characters/dj';
import doomlord from 'madness-classics/characters/doomlord';
import drunk from 'madness-classics/characters/drunk';
import emo from 'madness-classics/characters/emo';
import engineer from 'madness-classics/characters/engineer';
import eurocrat from 'madness-classics/characters/eurocrat';
import floridaman from 'madness-classics/characters/floridaman';
import folkie from 'madness-classics/characters/folkie';
import foreman from 'madness-classics/characters/foreman';
import gatekeeper from 'madness-classics/characters/gatekeeper';
import gent from 'madness-classics/characters/gent';
import goth from 'madness-classics/characters/goth';
import hippie from 'madness-classics/characters/hippie';
import hipster from 'madness-classics/characters/hipster';
import hotdog from 'madness-classics/characters/hotdog';
import hxckid from 'madness-classics/characters/hxckid';
import influencer from 'madness-classics/characters/influencer';
import knight from 'madness-classics/characters/knight';
import lifeguard from 'madness-classics/characters/lifeguard';
import mailcarrier from 'madness-classics/characters/mailcarrier';
import mascot from 'madness-classics/characters/mascot';
import medic from 'madness-classics/characters/medic';
import mime from 'madness-classics/characters/mime';
import mogul from 'madness-classics/characters/mogul';
import mourner from 'madness-classics/characters/mourner';
import neighbor from 'madness-classics/characters/neighbor';
import nonna from 'madness-classics/characters/nonna';
import officeguy from 'madness-classics/characters/officeguy';
import officewoman from 'madness-classics/characters/officewoman';
import nuguy from 'madness-classics/characters/nuguy';
import pallbearer from 'madness-classics/characters/pallbearer';
import paparazzo from 'madness-classics/characters/paparazzo';
import pauser from 'madness-classics/characters/pauser';
import phone from 'madness-classics/characters/phone';
import poet from 'madness-classics/characters/poet';
import poser from 'madness-classics/characters/poser';
import promoter from 'madness-classics/characters/promoter';
import punk from 'madness-classics/characters/punk';
import purist from 'madness-classics/characters/purist';
import rat from 'madness-classics/characters/rat';
import raver from 'madness-classics/characters/raver';
import roadie from 'madness-classics/characters/roadie';
import robot from 'madness-classics/characters/robot';
import runner from 'madness-classics/characters/runner';
import scenekid from 'madness-classics/characters/scenekid';
import security from 'madness-classics/characters/security';
import skater from 'madness-classics/characters/skater';
import soundguy from 'madness-classics/characters/soundguy';
import stoner from 'madness-classics/characters/stoner';
import streetteam from 'madness-classics/characters/streetteam';
import suit from 'madness-classics/characters/suit';
import surfer from 'madness-classics/characters/surfer';
import tourist from 'madness-classics/characters/tourist';
import troll from 'madness-classics/characters/troll';
import waiter from 'madness-classics/characters/waiter';
import welder from 'madness-classics/characters/welder';
import wizard from 'madness-classics/characters/wizard';
import yeti from 'madness-classics/characters/yeti';
import zinekid from 'madness-classics/characters/zinekid';
import zombie from 'madness-classics/characters/zombie';
import { CAT_DEFS } from 'madness-classics/characters/cat';
import { diverse } from 'madness-classics/characters/person';

/** The black cat: Catroller's, at the size of a cat on these boards. */
const blackcat = { ...CAT_DEFS['cat-black'], scale: 0.8 };

/** The default sculpt for each role. Non-human and highly specific sculpts remain unchanged. */
export const BASE_CAST = Object.freeze({
  alien, archaeologist, beerguy, blackcat, blader, bouncer, cabbie, corgi, coroner, cowboy,
  critic, cultist, cyclist, crossingguard, dj, doomlord, drunk, emo, engineer, eurocrat, floridaman, folkie, foreman,
  gatekeeper, gent, goth, hippie, hipster, hotdog, hxckid, influencer, knight, lifeguard, mailcarrier, mascot, medic,
  mime, mogul, mourner, neighbor, nonna, nuguy, officeguy, officewoman, pallbearer, paparazzo, pauser, phone, poet, poser,
  promoter, punk, purist, rat, raver, roadie, robot, runner, scenekid, security, skater, soundguy, stoner,
  streetteam, suit, surfer, tourist, troll, waiter, welder, wizard, yeti, zinekid, zombie,
});

const OUTFITS = Object.freeze([
  { top: '#287b83', bottom: '#34444f', accent: '#d8b56d' },
  { top: '#a94d46', bottom: '#303c50', accent: '#e2ba78' },
  { top: '#b8893f', bottom: '#394135', accent: '#e2d7c3' },
  { top: '#3d6595', bottom: '#333c52', accent: '#b7c3d0' },
  { top: '#785a87', bottom: '#453848', accent: '#c8a3b4' },
  { top: '#47735a', bottom: '#35443c', accent: '#d2c28e' },
  { top: '#bd6959', bottom: '#4b3940', accent: '#d9c7a8' },
  { top: '#586674', bottom: '#3d454d', accent: '#c6a15c' },
]);
const UPPER_CLOTHES = new Set(['torso', 'sleeve', 'cuff']);
const LOWER_CLOTHES = new Set(['legs', 'shin']);
const ACCENT_CLOTHES = new Set(['hand', 'boot', 'belt', 'buckle', 'sole', 'sandals']);

function hashSeed(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return hash >>> 0;
}

function clothingLook(definition, outfit) {
  const palette = definition.palette();
  const look = {};
  for (const slot of Object.keys(palette.look ?? {})) {
    if (UPPER_CLOTHES.has(slot)) look[slot] = outfit.top;
    else if (LOWER_CLOTHES.has(slot)) look[slot] = outfit.bottom;
    else if (ACCENT_CLOTHES.has(slot)) look[slot] = outfit.accent;
  }
  return look;
}

// Four stable looks per human: original plus three seeded skin/eye/hair and clothing combinations.
const VARIANT_DEFS = {};
const APPEARANCE_VARIANTS = {};
const APPEARANCE_PALETTES = {};
for (const [name, definition] of Object.entries(BASE_CAST)) {
  const variants = [name];
  if (typeof definition.variant === 'function' && typeof definition.palette === 'function') {
    const original = definition.palette();
    APPEARANCE_PALETTES[name] = Object.freeze({ skin: original.skin, eyes: original.eyes, hair: original.hair, look: original.look });
    const used = {
      skin: new Set([original.skin]),
      eyes: new Set([original.eyes]),
      hair: new Set(original.hair === null ? [] : [original.hair]),
    };
    for (let index = 1; index < 4; index++) {
      const variantName = name + '__appearance_' + index;
      let colors;
      for (let attempt = 0; attempt < 128; attempt++) {
        colors = diverse(hashSeed(name + ':person:' + index) + attempt * 7919);
        if (!used.skin.has(colors.skin) && !used.eyes.has(colors.eyes) && (original.hair === null || !used.hair.has(colors.hair))) break;
      }
      used.skin.add(colors.skin);
      used.eyes.add(colors.eyes);
      if (original.hair !== null) used.hair.add(colors.hair);
      const outfit = OUTFITS[(hashSeed(name + ':outfit') + index - 1) % OUTFITS.length];
      const look = clothingLook(definition, outfit);
      VARIANT_DEFS[variantName] = definition.variant({
        ...colors,
        look,
        name: (definition.name ?? name) + '-appearance-' + index,
      });
      APPEARANCE_PALETTES[variantName] = Object.freeze({ skin: colors.skin, eyes: colors.eyes, hair: colors.hair, look });
      variants.push(variantName);
    }
  }
  APPEARANCE_VARIANTS[name] = Object.freeze(variants);
}

export const CAST = Object.freeze({ ...BASE_CAST, ...VARIANT_DEFS });

export function appearanceVariantsFor(model) {
  return APPEARANCE_VARIANTS[model] ?? [model];
}

export function appearanceModelFor(model, seed = 0) {
  const variants = appearanceVariantsFor(model);
  const index = (Math.trunc(Number(seed) || 0) >>> 0) % variants.length;
  return variants[index];
}


/** The actual seeded colors supplied to a cast variant (including recolored hair). */
export function appearancePaletteFor(model) {
  return APPEARANCE_PALETTES[model] ?? null;
}
