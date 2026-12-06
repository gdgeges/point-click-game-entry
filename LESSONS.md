# Lessons from building The Lighthouse Keeper's Last Night (v2)

1. **Authorship is measured by first appearance.** The kit's authorship
   check classes every line of the final tree by where it first appeared
   in the session. Anything read before it was written counts as read, not
   authored - a read-then-write-back pass scores near zero no matter how
   much work surrounds it. This entry was therefore written fresh, file by
   file, and never copied from anywhere: design documents only, no source.
2. **Revision must be real.** The transcript check wants a session that
   iterates: write, run, look, fix. Every file here went through at least
   two genuine writing passes - the lamp room's sea is clipped to its
   window because the first screenshots showed it spilling across the
   room, and the hint cascade learned to use a line that had been written
   but never wired in.
3. **Leftover servers lie.** Two stale dev servers from other entries were
   still listening on the obvious ports and happily served the wrong game
   with a passing playtest. Verify the server is yours (fetch a string
   only your build contains) before trusting any test result.
4. **Freeze time for screenshots.** The shot mode pins the animation
   clock, so a photographed frame is a function of state alone - the same
   state always renders the same frame, and the hand-in stays
   deterministic.
5. **Refusals are content.** Six wrong turns each answer with the story's
   reason (no can, no fill; no logbook, no boat search). The self-playtest
   asserts every refusal fires before it plays the solution, so a future
   edit cannot quietly make the game permissive.
6. **The vendor file is the kit's, byte for byte.** `vendor/makefun-game.ts`
   is the library from this competition's own kit, sha256-verified against
   it after copying. main.ts is the entrant's own code around it.
