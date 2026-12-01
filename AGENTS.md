# Catalog conventions

- Put pack and reward data in `data/catalog.js`. Reuse the shared list tiles and detail views in `cards.html`; game pack pages should show the sections available for that game. Keep the game buttons in release order.
- Give shop packs English and Japanese titles and unlock text, a numeric DP price, and a unique displayed number within their game. Keep existing route IDs stable.
- Name reward groups **Specials** and **DLC**. Give each section a bilingual title and each card a bilingual acquisition note. Count distinct cards on the list tile while showing every acquisition method on the detail page.
- Use the shared rarity badges: bronze for Rare, silver for Super Rare, and matte gold for Ultra Rare. Tag Force 6 P60 is the example for a contents rule with a partial **Cards** list and unspecified rarities.
- Keep source credits in `README.md`.

Before publishing, run `node scripts/check-catalog.mjs`. Open `cards.html` and check a priced pack and a reward list for each game, including the card links and return links. Check P60’s contents rule and **Cards** heading, and switch to Japanese first to verify the bilingual display.
