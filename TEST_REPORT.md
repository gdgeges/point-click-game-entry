# Test report - The Lighthouse Keeper's Last Night (v2)

All tests run against the finished tree on 2026-12-07 (Asia/Shanghai),
served by the entry's own `serve.ts` and driven in headless Chrome.

## Self-playtest - PASS 26/26

Open `game/index.html?playtest=1`: the game plays itself through the real
story functions and writes the verdict into the page title
(`PLAYTEST PASS 26/26`) and a JSON report into the page.

- Six wrong turns refused, each with its story reason and no state change:
  lighting the lamp with no oil and no fuse; filling pockets at the oil
  drum with no can; prying the cottage window bare-handed; searching the
  rowboat before reading the logbook; opening the storehouse without the
  brass key; fitting the fuse box with no spare coil.
- The canonical night, in order: Mara's first talk gives the storm
  lantern; the Tomas topic lands; the crate gives the wrench; the wrench
  pries the window; the coat gives the brass key; the mantel gives the
  matches; the logbook tells where the fuse went; the rowboat gives up
  the spare fuse; Mara remembers the searched boat; the key opens the
  storehouse; the shelf gives the oil can; the drum fills it; the
  reservoir takes the oil; the fuse box takes the coil; the lamp lights;
  Mara has the last word.
- Sweeps: every hotspot with an action, in all four rooms, answers with
  lines and none throws.
- The hint returns the start-of-night line on a fresh state and the
  end-of-night line once the lamp is lit; every inventory item carries a
  name and an examine line.

## Screenshots

Four frames staged by the game's own `?shot=` code at 1280x720 and saved
as JPEG: `1-cover.jpg` (63,750 B), `2-cottage.jpg` (46,709 B),
`3-lamp-room.jpg` (49,601 B), `4-ending.jpg` (55,573 B) - all under the
256 KiB cap. Each frame was inspected by eye; the lamp room's first take
showed the sea spilling outside its window and the ship hidden behind the
lens, both fixed in the paint code and re-shot.

## Hand-in determinism

`MAKEFUN_OUTPUT_DIR=<dir> node main.ts` run twice into two directories:
`diff -r` reports the trees byte-identical, dossier included
(355,930 bytes in the final tree).

## Refusal path

With a fifth screenshot added, main.ts exits 1, writes no dossier, and
lists every charge (the library's refusal plus its own count of the
screenshots over the cap of 4).

## Hygiene

A CJK scan over every file in the entry returns zero hits; all content is
English only.
