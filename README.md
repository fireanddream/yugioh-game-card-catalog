# Yu-Gi-Oh! Offline Card Catalog

An unofficial English–Japanese card and pack catalog for **Yu-Gi-Oh! Nightmare Troubadour**, **Yu-Gi-Oh! GX Spirit Summoner**, **Yu-Gi-Oh! World Championship 2008**, **Yu-Gi-Oh! 5D's World Championship 2010**, and **Yu-Gi-Oh! 5D's Tag Force 6**. It covers **5,311 card entries**, **196 shop packs**, and **32 purchasable decks**, plus Specials and DLC.

## How to use

### Online

[Open the online catalog](https://fireanddream.github.io/yugioh-game-card-catalog/cards.html) in your browser.

### Offline

Visit the [Releases page](https://github.com/fireanddream/yugioh-game-card-catalog/releases) for the offline package.

## What you can look up

- Search card names and effects in English or Japanese. Use the **Monsters**, **Spells**, and **Traps** tabs and **More filters** to narrow the results.
- Check card stats and pack appearances, or browse packs by game to see contents, rarities, and unlock requirements.
- Browse **Specials** for trades, Duel World gifts, starter decks, race rewards, and story awards. **DLC** lists daily downloads and earlier Tag Force links. World Championship 2010’s Turbo Duel cards are listed by name.
- Choose a game in **Ban Lists** to see its default list, grouped by Forbidden, Limited, and Semi-Limited in Yugipedia’s card order.

## Known limitation: card errata

Printed card entries use a bundled snapshot of the latest card data returned by the API. Some cards were changed by later balance errata, so the displayed effect may differ from the one used in the original games. For example, the current **Future Fusion** waits until your first Standby Phase after activation to send Fusion Materials, and the current **Sangan** restricts activating cards or effects with the searched name for the rest of the turn.

Documented Tag Force-specific effects are labeled **TF original** where available. Reconstructing historical pre-errata wording for every card is outside the scope of this catalog.

## Data sources

- Pack lists and unlock requirements: Japanese Atwiki guides for [Tag Force 6](https://w.atwiki.jp/1548908-tf6/) (including its [TF original card list](https://w.atwiki.jp/1548908-tf6/pages/730.html)) and [Nightmare Troubadour](https://w.atwiki.jp/1548908-nt/).
- Nightmare Troubadour Specials: Atwiki’s [route events](https://w.atwiki.jp/1548908-nt/pages/14.html), [cards outside packs](https://w.atwiki.jp/1548908-nt/pages/16.html), and [card trades](https://w.atwiki.jp/1548908-nt/pages/47.html).
- Spirit Summoner: [Yugipedia pack lists and rarities](https://yugipedia.com/wiki/Yu-Gi-Oh!_GX_Spirit_Caller_Card_Pack_List), [acquisition details and localized duelist names](https://yugipedia.com/wiki/Yu-Gi-Oh!_GX_Spirit_Caller), and Atwiki’s [pack numbering](https://w.atwiki.jp/1548908/pages/15.html) and [special acquisitions](https://w.atwiki.jp/1548908/pages/729.html).
- World Championship 2008: Atwiki’s [packs and Structure Decks](https://w.atwiki.jp/1548908-08/pages/10.html), [Amazoness rewards](https://w.atwiki.jp/1548908-08/pages/831.html), and [daily and event downloads](https://w.atwiki.jp/1548908-08/pages/738.html); GameFAQs’ [Card/Pack List by c0rps3](https://gamefaqs.gamespot.com/ds/943071-yu-gi-oh-world-championship-2008/faqs/51004) and [Card Gift FAQ by Modata](https://gamefaqs.gamespot.com/ds/943071-yu-gi-oh-world-championship-2008/faqs/80981). Cross-checked with Atwiki’s [gifts and downloads outside regular packs and decks](https://w.atwiki.jp/1548908-08/pages/11.html) and Yugipedia’s [Zombie Madness checklist](https://yugipedia.com/wiki/Structure_Deck:_Zombie_Madness).
- World Championship 2010: Atwiki’s [shop inventory, prices and unlocks](https://w.atwiki.jp/1548908-10/pages/15.html), Yugipedia’s [booster list](https://yugipedia.com/wiki/Booster_Pack_List_%28WC10-VG%29), and GameFAQs’ [Card/Pack List by c0rps3](https://gamefaqs.gamespot.com/ds/978594-yu-gi-oh-5ds-world-championship-2010-reverse-of-arcadia/faqs/59155). Specials use Yugipedia’s [initial decks](https://yugipedia.com/wiki/Initial_Deck_%28World_Championship_2010%29) and [race rewards](https://yugipedia.com/wiki/Race_rewards_%28World_Championship_2010%29), cross-checked with Atwiki’s [race guide](https://w.atwiki.jp/1548908-10/pages/97.html). Daily downloads follow [Yugipedia’s schedule](https://yugipedia.com/wiki/Yu-Gi-Oh!_5D%27s_Reverse_of_Arcadia_Card_Downloads).
- Default ban lists: Yugipedia’s [Nightmare Troubadour](https://yugipedia.com/wiki/Yu-Gi-Oh!_Nightmare_Troubadour:_Forbidden/Limited_Lists), [Spirit Summoner](https://yugipedia.com/wiki/Yu-Gi-Oh!_GX_Spirit_Caller/Forbidden_Restricted_Lists), [World Championship 2008 (September 2007)](https://yugipedia.com/wiki/September_2007_Lists_%28WC08-VG%29), [World Championship 2010 (September 2009 OCG)](https://yugipedia.com/wiki/September_2009_Lists_%28OCG%29), and [Tag Force 6 (March 2011)](https://yugipedia.com/wiki/March_2011_Lists_%28Tag_Force_6%29) lists. Cross-checked with Atwiki’s [Nightmare Troubadour restrictions](https://w.atwiki.jp/1548908-nt/pages/26.html) and [Tag Force 6 game-original restrictions](https://w.atwiki.jp/1548908-tf6/pages/18.html). Yugipedia’s [World Championship 2010 tournament restrictions](https://yugipedia.com/wiki/Yu-Gi-Oh!_5D%27s_World_Championship_2010:_Reverse_of_Arcadia#Banned_cards) describe a separate downloadable list.
- Card data and artwork: [YGOPRODeck API](https://ygoprodeck.com/api-guide/), the [card-history dataset](https://github.com/db-ygorganization-com/yugioh-card-history), and [yugioh_cardlist_scraper](https://github.com/Pietracoops/yugioh_cardlist_scraper).
- Additional card text and artwork references: [Konami’s card database](https://www.db.yugioh-card.com/yugiohdb/?request_locale=en), [Atwiki card pages](https://w.atwiki.jp/1548908-card/), [Yu-Gi-Oh! Wiki](https://yugioh.fandom.com/), and [Yugipedia](https://yugipedia.com/). Yu-Gi-Oh! Wiki text is credited to its contributors under [CC BY-SA](https://www.fandom.com/licensing).

## AI disclosure

This project was developed entirely with **GPT-6.2 Sol**, including the code, data collection and processing, translations, and documentation.

## Disclaimer

Yu-Gi-Oh!, its games, and the related card names, text, artwork, and other assets are the property of KONAMI and their respective rights holders. This is an unofficial fan project and is not affiliated with, endorsed by, or sponsored by KONAMI.
