# Stella Math & English Game — Agent Instructions

## Project Overview
Single-file HTML game (no build tools or dependencies). All CSS/JS inline. Pure vanilla JavaScript with localStorage persistence.

## File Structure
```
0407-using-local-ai/
├── stella-math-test-21.html   # Only source file — all logic here
└── english-questions/          # 6 JSON files, one per level (L10-L15)
    ├── eng_y3_L10_001.json     # 20 questions each
    ├── eng_y3_L11_001.json
    ├── eng_y3_L12_001.json
    ├── eng_y3_L13_001.json
    ├── eng_y3_L14_001.json
    └── eng_y3_L15_001.json
```

## Currency System (Critical)
Three separate currencies stored in localStorage:
- **Coins**: +10 per correct answer. Spent on outfits/shoes/hair/pets in Shop. Also used for pet feeding mechanics (hunger slows below 105 coins, stops at <55).
- **Flowers**: +1 per correct answer. Used for level progression AND buying pets. Cumulative across sessions.
- **Food**: Earned via Pet Biscuit purchase. Spent when feeding pets (1 item = +30% hunger bar).

## Dual-Language Mode
`curLang` is 'en' or 'zh'. Affects:
- UI text via `getLangText(key)`
- Math problem rendering (Chinese mode uses Chinese characters)
- Pet names/descriptions from `ShopData.pets[].zh/en` properties

**When modifying question generation or UI strings, update both language versions.**

## Question System Logic
| Level Range | Type | Details |
|-------------|------|---------|
| 1–4 | Math only | Addition-only for levels ≤3; multiplication/division gradually introduced after |
| 5–15 | 50/50 random | Math or English questions loaded from JSON files |
| 16+ | Math only | Returns to math-only mode |

English question file naming: `eng_y3_L{level}_{seq}.json` (e.g., `eng_y3_L10_001.json`)

JSON schema per question: `{id, level, category (spelling|grammar|punctuation), question, options[], answer, explanation}`

## Key Functions (Must Know)
- `generateQuestion()`: Math for levels ≤4; loads English JSON files for levels 5+. Respects `curLang` for rendering.
- `checkAnswer()` / `verifyAnswer()`: Validate response → award coins/flowers/food → trigger particles.
- `buyItem()`, `equipOutfit()`, `purchasePet()`, `feedPet()`: All must call both `updateUI()` AND `saveState()`.

## Modals & Shortcuts
| Modal | Toggle Key | Selector |
|-------|------------|----------|
| Wardrobe/Shop | W | #open-wardrobe-btn |
| Pets Panel | P | #open-pets-btn (inside wardrobe) |
| Debug Menu | D | debugIcon span |

## Level Progression
Current level stored in localStorage. `nextReqCoins()` returns coin threshold for next level unlock.

**Difficulty scaling**: Addition-only for levels ≤3, then multiplication/division gradually introduced.

## Garden & Trees
- **Garden**: Flower-growing mechanic (flowers = currency)
- **Trees**: Decorative with possible special effects
- Stored via `stella_garden` and `stella_trees`

## Reset Mechanism
"Reset Game" button clears all localStorage and reloads page. Use before testing major changes.
