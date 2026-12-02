# Catalog conventions

- Put pack, reward, and ban list data in `data/catalog.js`. Reuse the shared list tiles and detail views in `cards.html`; game pack pages should show the sections available for that game. Keep the game buttons in release order.
- Give shop packs English and Japanese titles and unlock text, a numeric DP price, and a unique displayed number within their game. Keep existing route IDs stable.
- Name reward groups **Specials** and **DLC**. Give each section a bilingual title and each card a bilingual acquisition note. Count distinct cards on the list tile while showing every acquisition method on the detail page.
- On card details, show **Pack appearances** in one grid of pack and reward tiles. Identify the game with each tile's badge; omit per-game headings.
- Place **Ban Lists** beside **Cards** and **Packs**. Offer one default list per game, with no separate list title or extra filters. Show the cards directly under **Forbidden**, **Limited**, and **Semi-Limited**, with bilingual restriction labels and a return link from each card. Keep Yugipedia’s card order within each section in both language orders. Tag Force 6 uses March 2011, including the six game-original restrictions cross-checked against `ban lists/`.
- Reserve browser Back and Forward for page navigation. Keep same-page tabs and filters out of history. Ban Lists game tabs replace the current history entry to keep each game's URL shareable and restore the selected game when returning via Back or Forward.
- Use the shared rarity badges: bronze for Rare, silver for Super Rare, and matte gold for Ultra Rare. Tag Force 6 P60 is the example for a contents rule with a partial **Cards** list and unspecified rarities.
- Keep source credits in `README.md`.

Before publishing, run `node scripts/check-catalog.mjs`. In `cards.html`, switch to Japanese first and check a priced pack, a reward list, and the default ban list for each game, including the card links and return links. Check ban list section and card order, and P60’s contents rule and **Cards** heading.
