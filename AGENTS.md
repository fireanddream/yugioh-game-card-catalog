# Catalog conventions

- Put pack, reward, and ban list data in `data/catalog.js`. Reuse the shared list tiles and detail views in `cards.html`; game pack pages should show the sections available for that game.
- Keep game buttons, game badges on Cards results, **Pack appearances**, and **Ban list appearances** in release order: Nightmare Troubadour, Spirit Summoner, Tag Force 6. Ask the user where to place a new game when adding it.
- Give shop packs English and Japanese titles and unlock text, a numeric DP price, and a number unique within their game. Show the number on the game's pack list and the pack detail page. Keep existing route IDs stable.
- Name reward groups **Specials** and **DLC**. Give each section a bilingual title and each card a bilingual acquisition note. Count distinct cards on the list tile while showing every acquisition method on the detail page.
- On card details, show **Pack appearances** in one grid of pack and reward tiles with a game badge on each tile. Omit per-game headings and pack number badges.
- Place **Ban Lists** beside **Cards** and **Packs**, with one default list per game and no separate list title or extra filters. Group cards under bilingual **Forbidden**, **Limited**, and **Semi-Limited** headings. Preserve Yugipedia’s card order within each section in both language orders, and link each card detail back to its source list. Use March 2011 for Tag Force 6, including its six game-original restrictions.
- Keep same-page tabs and filters out of browser history. Ban Lists game tabs replace the current entry so game URLs stay shareable and Back and Forward restore the selected game.
- Use the shared rarity badges: bronze for Rare, silver for Super Rare, and matte gold for Ultra Rare.
- Keep source credits in `README.md`.

Before publishing, run `node scripts/check-catalog.mjs`. In `cards.html`, switch to Japanese first. For each game, open a priced pack, a reward list, and the default ban list, and test their card and return links. Check ban list section and card order. Verify that Tag Force 6 P60 shows its contents rule above the partial **Cards** list, with no badges for unspecified rarities.
