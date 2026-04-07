# Stella Game — Agent Notes

## Architecture
- Single self-contained HTML file (`stella-math-test-21.html`) with embedded CSS/JS. No build tools, no dependencies.
- State persists via `localStorage`. Keys: `stella_garden`, `stella_trees`, `stella_inventory`, `stella_pets`, `stella_wardrobe`, `stella_lang`, `stella_level`, `stella_coins`, `stella_flowers`, `stella_food`.
- On load, the game migrates legacy keys prefixed with `stella_v1_` to new names and clears the old ones.

## Currency System
- **Coins**: Earned from correct math answers; spent on outfits in Shop.
- **Flowers**: Earned from correct math answers (5 per correct answer); used as currency for buying pets AND feeding them (cost = 10 flowers + 2 food items per feed). Total flowers across all sessions is displayed separately.
- **Food**: Earned from correct math answers; used alongside flowers when feeding pets.
- Always update both `updateUI()` and persist via `saveState()` after any state change.

## Dual-Language Mode (`stella_lang` = 'en' or 'zh')
Language affects:
1. UI text strings (titles, labels, buttons) — use `getLangText(key)` for translations.
2. Math problem generation — Chinese mode uses 中文 characters in problems; English uses digits/words.
3. Pet names and descriptions are language-specific (see `petCatalog`).

## Key Functions
- `generateQuestion()`: Creates math problems based on current level and selected difficulty; respects `curLang` for text rendering.
- `checkAnswer()` / `verifyAnswer()`: Validates response, awards coins/flowers/food, triggers particle effects.
- `buyItem()` / `equipOutfit()` / `purchasePet()` / `feedPet()`: State mutations that must call both `updateUI()` and `saveState()`.

## Modals & Shortcuts
| Modal | Toggle Key | Button ID |
|-------|------------|-----------|
| Wardrobe/Shop | W | open-wardrobe-btn |
| Pets Panel | P | open-pets-btn (shown in wardrobe) |
| Debug Menu | D | debugIcon span |

## Level Progression
- `currentLevel` stored in localStorage. Each level requires a certain coin threshold to unlock the next (`nextReqCoins()`).
- Math difficulty scales with level: addition only for levels ≤3, then multiplication/division gradually introduced.

## Reset Mechanism
- "Reset Game" button clears all localStorage and reloads the page — use this before testing major changes.
