# Stella Game — Agent Notes

## Architecture
Single HTML file (`stella-math-test-21.html`). All CSS/JS inline. No build tools or dependencies.

## State & Storage
All state lives in localStorage with prefix `stella_`: garden, trees, inventory, pets, wardrobe, lang, level, coins, flowers, food. Legacy keys prefixed `stella_v1_` are auto-migrated on load.

## Currency System
- **Coins**: +10 per correct answer. Spent on outfits/shoes/hair/pets in Shop. Also used for pet feeding mechanics (hunger slows below 105 coins, stops at <55).
- **Flowers**: +1 per correct answer. Used for level progression and buying pets. Total flowers are cumulative across sessions.
- **Food**: Earned via Pet Biscuit purchase. Spent when feeding pets (1 item = +30% hunger bar).

## Dual-Language Mode
`curLang` is 'en' or 'zh'. Language affects:
- UI text via `getLangText(key)`
- Math problem rendering (Chinese mode uses 中文 characters)
- Pet names/descriptions from `ShopData.pets[].zh/en` properties

**Important**: When modifying question generation or UI strings, update both language versions.

## Question System
- **Levels 1–4**: Math only. Difficulty scales: addition only for levels ≤3; multiplication/division introduced gradually after.
- **Levels 5–15**: 50/50 random chance between Math and English questions.
- **Level 16+**: Math only again.

English questions are loaded from JSON files in `english-questions/` directory. Naming pattern: `eng_y3_L{level}_{seq}.json`. Each file contains a 20-question array with schema: `{id, level, category (spelling|grammar|punctuation), question, options[], answer, explanation}`.

## Key Functions
- `generateQuestion()`: Math for levels ≤4; loads English JSON files for levels 5+. Respects `curLang` for rendering.
- `checkAnswer()` / `verifyAnswer()`: Validate response → award coins/flowers/food → trigger particles.
- `buyItem()`, `equipOutfit()`, `purchasePet()`, `feedPet()`: All must call `updateUI()` AND `saveState()`.

## Modals & Shortcuts
| Modal | Toggle Key | Selector |
|-------|------------|----------|
| Wardrobe/Shop | W | #open-wardrobe-btn |
| Pets Panel | P | #open-pets-btn (inside wardrobe) |
| Debug Menu | D | debugIcon span |

## Level Progression
Current level stored in localStorage. `nextReqCoins()` returns coin threshold for next level unlock. Math difficulty scales: addition-only for levels ≤3, then multiplication/division gradually introduced.

## Garden & Trees
Garden is the flower-growing mechanic (flowers = currency). Trees are decorative with possible special effects. Stored via `stella_garden` and `stella_trees`.

## Reset Mechanism
"Reset Game" button clears all localStorage and reloads page. Use before testing major changes.
