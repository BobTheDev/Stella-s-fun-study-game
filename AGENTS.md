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
3. Pet translations live in `ShopData.pets[].zh/en` — not a separate catalog object.

## Question Mixing (Levels 1-15)
For levels 1-15, Math and English questions have a 50/50 random chance to appear. Levels >15 show only math problems. Both subjects are displayed together in the level hint bar (`hints[curLang][idx]`).

## Key Functions
- `generateQuestion()`: Creates math problems (levels ≤4) or loads English questions from JSON files (`english-questions/`) for levels 5+. Respects `curLang` for text rendering.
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

## English Questions (Levels 5+)
For levels 5 and above, questions are loaded from JSON files in `english-questions/`. Each file follows a naming pattern: `eng_y3_L{level}_{seq}.json`.
**Question schema:**
```javascript
{
  "id": "string",
  "level": number,
  "category": "spelling" | "grammar" | "punctuation",
  "question": "string",
  "options": ["string"],
  "answer": "string (must match an option exactly)",
  "explanation": "string"
}
```

## Pet Catalog
The `petCatalog` object defines available pets with language-specific properties:
- `names`: `{ en: "...", zh: "..." }`
- `descriptions`: `{ en: "...", zh: "..." }`
- `cost`: flowers required to purchase
- `feedCost`: food items required per feeding

## Garden & Trees
The garden is where players grow flowers (currency). Trees provide decorative elements and may have special effects. Both are stored in `stella_garden` and `stella_trees` localStorage keys respectively.

## Reset Mechanism
- "Reset Game" button clears all localStorage and reloads the page — use this before testing major changes.
