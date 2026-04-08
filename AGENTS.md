# Stella Math & English Game — Agent Instructions

## Project Overview
Single-file HTML game (no build tools or dependencies). All CSS/JS inline. Pure vanilla JavaScript with localStorage persistence.

## File Structure
```
0407-using-local-ai/
├── stella-math-test-21.html   # Only source file — all logic here (v17.1)
└── english-questions/          # 15 JSON files (L01-L15)
    ├── eng_y3_L01_001.json     # 20 questions each
    ├── eng_y3_L02_001.json
    └── ...L03-L15
```

## Currency System (Critical)
Three separate currencies stored in localStorage:
- **Coins**: +10 per correct answer. Spent on outfits/shoes/hair/pets in Shop. Also used for pet feeding mechanics (hunger slows below 105 coins, stops at <55).
- **Flowers**: +1 per correct answer. Used for level progression AND buying pets. Cumulative across sessions.
- **Food**: Earned via Pet Biscuit purchase. Spent when feeding pets (1 item = +30% hunger bar).

## Dual-Language Mode
`curLang` is 'en' or 'zh'. Affects:
- UI text via `t(key)` function (Texts object at line 160)
- Math problem rendering (Chinese mode uses Chinese characters)
- Pet names/descriptions from `ShopData.pets[].zh/en` properties

**When modifying question generation or UI strings, update both language versions.**

## Question System Logic
Currently all questions are **math only** via `generateMathQuestion()`. English questions exist in inline `EnglishQuestions` array (line 192) but are not actively used in the game flow.

Math difficulty progression:
- L1-3: Addition only (≤10, ≤20, ≤50)
- L4-6: Addition + Subtraction
- L7-9: Addition + Subtraction + Multiplication (1-5, then 1-9)
- L10+: All operations including Division

Word problems gradually introduced at L5+ (10%-70% probability based on level).

**Note**: JSON files in `english-questions/` folder are NOT loaded at runtime (questions are embedded inline).

## Key Functions
- `generateMathQuestion(level)`: Generates math problems with difficulty scaling by level. Called from `startMath()`.
- `startMath()`: Triggered when player touches wizard. Shows math modal with level-appropriate question.
- `checkMathAns(input, correct)`: Validates answer, awards coins/flowers, triggers particles.
- `feedPet(id)`: Feeds pet (+30% hunger), requires food inventory.
- `updateUI()` / `saveGame()`: Must call both after any state change.

## Modals & Shortcuts
| Modal | Toggle Key | Selector |
|-------|------------|----------|
| Wardrobe/Shop | C | #open-wardrobe-btn |
| Pets Panel | P | #open-pets-btn (inside wardrobe) |
| Debug Menu | D | debugIcon span |

## Level Progression
Current level stored in localStorage. `nextReqCoins()` returns coin threshold for next level unlock.

## Garden & Trees
- **Garden**: Flower-growing mechanic (flowers = currency)
- **Trees**: Decorative with possible special effects
- Stored in runtime arrays (`garden`, `trees`)

## Reset Mechanism
"Reset Game" button clears all localStorage and reloads page. Use before testing major changes.
