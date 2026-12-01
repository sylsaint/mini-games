# 折页之间 / The Folded Atlas

Public route: /games/tide-post/. The previous self-contained release is still available at /games/tide-post/offline.html.

## Svelte monorepo structure

The static SvelteKit page delegates to the games package. TideWorlds.svelte owns navigation, progressive hints, history, sound, and local progress; PictureBoard.svelte owns the common input model. Chapter definitions and SVG illustrations are separate from the pure game reducer. UI chrome uses the shared Button component. No backend, new library, or external asset requests are needed.

Seven independent volumes, four chapters each, for 28 puzzles. The six non-Tide volumes add a third chapter that joins several previous ideas and a fourth-chapter finale. A local chapter navigator allows replay of already cleared puzzles. Use visual cause-and-effect (a gear must face its mate, a paper silhouette must match the projected outline, a pressure tank needs air). State transitions require explicit conditions; a connected driver turns an adjacent gear in the opposite direction, and guarded picture details only reveal a powered panel after the surrounding layout is correct. Wrong placement preserves every piece. There is a two-step hint and undo, but no timer.

Original saves migrate completed Tide chapters from the old same-origin browser key on first load. The new key stores completed puzzles per world; unsolved puzzle position is not persisted. Worlds unlock at the beginning and may be played in arbitrary order.

## Verification

npm run check covers the Svelte route, the offline export and the pure reducer. tests/browser/tide-post.spec.js starts from the portal and checks migration, then plays all seven volumes on all configured browser projects.
