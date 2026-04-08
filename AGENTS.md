# Stella Math & English Game — Agent Instructions

## Project Overview
Single-file HTML game (no build tools or dependencies). All CSS/JS inline. Pure vanilla JavaScript with localStorage persistence. Direct-run: double-click `stella-math-test-21.html` in a browser (localStorage saves progress); use the in-page Reset button to clear data when testing.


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
- **Coins**: +10 per correct answer; spent on outfits/shoes/hair/pets. Pet hunger recovery slows when coins <105 and halts when <55.
- **Flowers**: +1 per correct answer; used for level progression and buying pets; cumulative across sessions.
- **Food**: Earned via Pet Biscuit purchase; feeding spends 1 item for +30% hunger bar (must own Food to feed).


## Dual-Language Mode
`curLang` is 'en' or 'zh'. Affects:
- UI text via `t(key)` function (Texts object at line 160)
- Math problem rendering (Chinese mode uses Chinese characters)
- Pet names/descriptions from `ShopData.pets[].zh/en` properties

**When adding/changing UI text, questions, or pet copy, update both `Texts` (en/zh) and `ShopData.pets` zh/en fields to keep languages in sync.**


## Question System Logic
Gameplay currently uses `generateMathQuestion()` only (math flow). An inline `EnglishQuestions` array (around line 192) exists but is not wired into the flow.

Math difficulty progression:
- L1-3: Addition only (≤10, ≤20, ≤50)
- L4-6: Addition + Subtraction
- L7-9: Addition + Subtraction + Multiplication (1-5, then 1-9)
- L10+: All operations including Division

Word problems gradually introduced at L5+ (10%-70% probability based on level).

**Note**: JSON files in `english-questions/` folder are NOT loaded at runtime (questions are embedded inline).


## Key Functions
- `generateMathQuestion(level)`: Generates math problems with difficulty scaling by level; called from `startMath()`.
- `startMath()`: Triggered when player touches wizard; shows math modal with level-appropriate question.
- `checkMathAns(input, correct)`: Validates answer, awards coins/flowers, triggers particles.
- `feedPet(id)`: Feeds pet (+30% hunger), requires Food inventory.
- `updateUI()` / `saveGame()`: Always call together after any state change (currencies, garden, pets) to keep UI and localStorage in sync.

All key logic lives inside `stella-math-test-21.html`; use in-file search to jump to these functions.


## Modals & Shortcuts
| Modal | Toggle Key | Selector |
|-------|------------|----------|
| Wardrobe/Shop | C | #open-wardrobe-btn |
| Pets Panel | P | #open-pets-btn (inside wardrobe) |
| Debug Menu | D | debugIcon span |

## Level Progression
Level is stored in localStorage. `nextReqCoins()` returns the coin threshold for the next unlock; coin gain is +10 per correct answer via `checkMathAns()`.


## Garden & Trees
- **Garden**: Flower-growing mechanic (flowers = currency)
- **Trees**: Decorative with possible special effects
- Stored in runtime arrays (`garden`, `trees`)

## Reset Mechanism
"Reset Game" button clears all localStorage and reloads page. Use before testing major changes.
