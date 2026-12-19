import { readFileSync } from "node:fs";

const catalogFile = new URL("../data/catalog.js", import.meta.url);
const rarityLabels = new Set(["Common", "Rare", "Super Rare", "Ultra Rare"]);
const rewardNames = new Set(["Specials", "DLC"]);
const reservedRoutes = new Set(["card", "cards", "pack", "packs", "ban-lists"]);
const tfOriginalGameOrder = ["tf1", "tf2", "tf3", "tf4", "tf5", "tf6"];
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const hasText = (value) => typeof value === "string" && value.trim().length > 0;
const isRouteId = (value) => typeof value === "string" && /^[a-z0-9][a-z0-9-]*$/.test(value);

function readCatalog() {
  const source = readFileSync(catalogFile, "utf8").trim();
  const assignment = /^window\.catalogData\s*=\s*([\s\S]+);$/.exec(source);
  if (!assignment) throw new Error("Expected a window.catalogData assignment.");
  const catalog = JSON.parse(assignment[1]);
  if (!isRecord(catalog) || !isRecord(catalog.packs) || !Array.isArray(catalog.cards) ||
      !isRecord(catalog.acquisitions) || !isRecord(catalog.banLists)) {
    throw new Error("Expected packs, acquisitions, and banLists objects and a cards array.");
  }
  return catalog;
}

function requireText(record, fields, location, errors) {
  for (const field of fields) {
    if (!hasText(record[field])) errors.push(`${location}: missing ${field}.`);
  }
}

function checkPacks(packs, cards, errors) {
  const numbers = new Map();
  for (const [id, pack] of Object.entries(packs)) {
    const location = `Pack ${id}`;
    if (!isRouteId(id) || !isRecord(pack)) {
      errors.push(`${location}: invalid ID or pack data.`);
      continue;
    }
    requireText(pack, ["game", "name", "japanese", "unlock", "unlockJapanese"], location, errors);
    if (!Number.isInteger(pack.dp) || pack.dp <= 0) {
      errors.push(`${location}: expected a positive integer DP price.`);
    }
    if (Object.hasOwn(pack, "contentsRule") || Object.hasOwn(pack, "contentsRuleJapanese")) {
      requireText(pack, ["contentsRule", "contentsRuleJapanese"], location, errors);
    }
    if (Object.hasOwn(pack, "cardNames")) {
      if (!Array.isArray(pack.cardNames) || !pack.cardNames.length) {
        errors.push(`${location}: expected at least one card name.`);
      } else {
        for (const [index, card] of pack.cardNames.entries()) {
          requireText(card ?? {}, ["name", "japanese"], `${location}, card ${index + 1}`, errors);
        }
      }
    }
    if (Object.hasOwn(pack, "deckCopies")) {
      if (!isRecord(pack.deckCopies)) {
        errors.push(`${location}: expected a record of Structure Deck copy counts.`);
      } else {
        for (const [cardId, copies] of Object.entries(pack.deckCopies)) {
          if (![2, 3].includes(copies)) errors.push(`${location}: invalid copy count for ${cardId}.`);
          if (!cards.some((card) => card?.id === cardId && Object.hasOwn(card.packs ?? {}, id))) {
            errors.push(`${location}: ${cardId} is not in this Structure Deck.`);
          }
        }
      }
    }
    const number = pack.number ?? id.toUpperCase();
    if (!hasText(number)) {
      errors.push(`${location}: invalid displayed pack number.`);
      continue;
    }
    const numberKey = JSON.stringify([pack.game, number.trim().toUpperCase()]);
    if (numbers.has(numberKey)) {
      errors.push(`${location}: ${number} is also used by ${numbers.get(numberKey)} in ${pack.game}.`);
    } else {
      numbers.set(numberKey, id);
    }
  }
}

function checkCards(cards, packs, errors) {
  const cardIds = new Set();
  const routeIds = new Set();
  for (const [index, card] of cards.entries()) {
    if (!isRecord(card) || !isRouteId(card.id)) {
      errors.push(`Card at index ${index}: invalid ID or card data.`);
      continue;
    }
    const location = `Card ${card.id}`;
    cardIds.add(card.id);
    if (!hasText(card.name) && !hasText(card.japanese)) {
      errors.push(`${location}: expected a display name.`);
    }
    const legacyIds = card.legacyIds ?? [];
    if (!Array.isArray(legacyIds)) errors.push(`${location}: legacyIds must be an array.`);
    const ids = Array.isArray(legacyIds) ? [card.id, ...legacyIds] : [card.id];
    for (const id of ids) {
      if (!isRouteId(id)) errors.push(`${location}: invalid legacy ID.`);
      else if (routeIds.has(id)) errors.push(`${location}: duplicate card route ${id}.`);
      else routeIds.add(id);
    }
    if (Object.hasOwn(card, "tfOriginalGames")) {
      const games = card.tfOriginalGames;
      let previous = -1;
      let valid = Array.isArray(games) && games.length > 0;
      if (valid) {
        for (const game of games) {
          const position = tfOriginalGameOrder.indexOf(game);
          if (position <= previous) {
            valid = false;
            break;
          }
          previous = position;
        }
      }
      if (!valid) errors.push(`${location}: tfOriginalGames must list unique TF games (tf1-tf6) in release order.`);
    }
    if (card.gameOriginal && !(Array.isArray(card.tfOriginalGames) && card.tfOriginalGames.includes("tf6"))) {
      errors.push(`${location}: gameOriginal card must include tf6 in tfOriginalGames.`);
    }
    for (const [field, appearances] of [
      ["packs", card.packs],
      ["alternateArtPacks", card.alternateArtPacks ?? {}],
    ]) {
      if (!isRecord(appearances)) {
        errors.push(`${location}: ${field} must be an object.`);
        continue;
      }
      for (const [packId, rarity] of Object.entries(appearances)) {
        if (!Object.hasOwn(packs, packId) || !isRecord(packs[packId])) {
          errors.push(`${location}: unknown pack ${packId} in ${field}.`);
          continue;
        }
        const pack = packs[packId];
        if (Array.isArray(pack.cardNames)) {
          errors.push(`${location}: ${packId} lists names without card links.`);
        }
        const unspecified = rarity === null && (hasText(pack.contentsRule) || isRecord(pack.deckCopies));
        if (!rarityLabels.has(rarity) && !unspecified) {
          errors.push(`${location}: invalid rarity for pack ${packId}.`);
        }
      }
    }
  }
  return cardIds;
}

function checkAcquisitions(acquisitions, cardIds, errors) {
  for (const [id, category] of Object.entries(acquisitions)) {
    const location = `Reward list ${id}`;
    if (!isRouteId(id) || reservedRoutes.has(id) || !isRecord(category)) {
      errors.push(`${location}: invalid ID or reward list data.`);
      continue;
    }
    requireText(category, ["game", "name", "japanese"], location, errors);
    if (!rewardNames.has(category.name)) errors.push(`${location}: use the name Specials or DLC.`);
    if (Object.hasOwn(category, "dp")) errors.push(`${location}: remove the shop price.`);
    if (!Array.isArray(category.sections) || category.sections.length === 0) {
      errors.push(`${location}: expected at least one section.`);
      continue;
    }
    for (const [index, section] of category.sections.entries()) {
      const sectionLocation = `${location}, section ${index + 1}`;
      if (!isRecord(section) || !Array.isArray(section.entries)) {
        errors.push(`${sectionLocation}: expected an entries array.`);
        continue;
      }
      requireText(section, ["name", "japanese"], sectionLocation, errors);
      if (Object.hasOwn(section, "description")) {
        requireText(section.description ?? {}, ["name", "japanese"], `${sectionLocation} description`, errors);
      }
      for (const [position, entry] of section.entries.entries()) {
        const entryLocation = `${sectionLocation}, card ${position + 1}`;
        if (!isRecord(entry)) {
          errors.push(`${entryLocation}: expected an acquisition record.`);
          continue;
        }
        if (Object.hasOwn(entry, "cardName")) {
          if (Object.hasOwn(entry, "cardId") || !isRecord(entry.cardName)) {
            errors.push(`${entryLocation}: expected a named card without a card ID.`);
          } else {
            requireText(entry.cardName, ["name", "japanese"], `${entryLocation} name`, errors);
          }
        } else if (!cardIds.has(entry.cardId)) {
          errors.push(`${entryLocation}: unknown card ID ${entry?.cardId ?? "(missing)"}.`);
        }
        requireText(entry, ["name", "japanese"], entryLocation, errors);
      }
    }
  }
}

function checkBanLists(banLists, games, cardIds, errors) {
  for (const game of games) {
    if (!Object.hasOwn(banLists, game)) errors.push(`Missing default ban list for ${game}.`);
  }
  for (const [game, list] of Object.entries(banLists)) {
    const location = `Ban list for ${game}`;
    if (!games.has(game) || !isRecord(list)) {
      errors.push(`${location}: unknown game or invalid list data.`);
      continue;
    }
    if (!isRecord(list.limits) || Object.keys(list.limits).length === 0) {
      errors.push(`${location}: expected card limits.`);
      continue;
    }
    for (const [id, limit] of Object.entries(list.limits)) {
      if (!cardIds.has(id)) errors.push(`${location}: unknown card ID ${id}.`);
      if (![0, 1, 2].includes(limit)) errors.push(`${location}: invalid copy limit for ${id}.`);
    }
  }
}

try {
  const { packs, cards, acquisitions, banLists } = readCatalog();
  const errors = [];
  checkPacks(packs, cards, errors);
  const cardIds = checkCards(cards, packs, errors);
  checkAcquisitions(acquisitions, cardIds, errors);
  const games = new Set(Object.values(packs).map((pack) => pack?.game).filter(hasText));
  checkBanLists(banLists, games, cardIds, errors);
  if (errors.length) {
    console.error(`Catalog check found ${errors.length} issue(s):\n${errors.map((error) => `- ${error}`).join("\n")}`);
    process.exitCode = 1;
  } else {
    const decks = Object.values(packs).filter((pack) => pack.deckCopies).length;
    const deckSummary = decks ? `, ${decks} Structure Decks` : "";
    console.log(`Catalog check passed: ${Object.keys(packs).length - decks} shop packs${deckSummary}, ${cards.length} card records, ${Object.keys(acquisitions).length} reward lists, ${Object.keys(banLists).length} default ban lists.`);
  }
} catch (error) {
  console.error(`Could not check data/catalog.js: ${error.message}`);
  process.exitCode = 1;
}
