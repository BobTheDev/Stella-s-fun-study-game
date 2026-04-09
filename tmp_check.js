
    // ---------- 配置与状态 ----------
    let curLang = localStorage.getItem('stella_lang') || 'zh';
    let coins = 0, flowers = 0, totalFlowers = 0, currentLevel = 1, petFood = 10;
    let garden = [], trees = [], particles = [];
    let equipped = { outfits: "Pink Dress", shoes: "Sneakers", hair: "Black Bob" };
    let ownedItems = { outfits: {"Pink Dress": true}, shoes: {"Sneakers": true}, hair: {"Black Bob": true} };
    let petsOwned = [], nextPetId = 1;
    let menuOpen = false, petPanelOpen = false, mathActive = false, debugOpen = false, selectedMathIndex = 0;
 let wizardDisabledUntil = 0, wizardHidden = false;
    let lastHungerTick = Date.now();
    let petPaused = false;
    let wrongRevealMs = parseInt(localStorage.getItem('stella_wrong_reveal_ms') || '5000', 10) || 5000;

    
    const GameConfig = {
        maxLevel: 50, maxPets: 10, keepPercent: 0.8,
        hStop: 55, hSlow: 105, sFactor: 0.3
    };

    const Texts = {
        zh: {
            nextReq: "🌼 需: 🌸{f} + 💰{c}", maxL: "已达满级", confirmBuy: "花费 💰{p} 购买 {n}？",
            correct: "✨ 正确! +10金币 +1花朵", wrong: "❌ 错误! 答案是 {a}",
            petLimit: "容量已满! (当前上限: {m})", rewardPet: "🎁 恭喜! 升级获得免费宠物: {n}!",
            petHome: "🏠 待命", petFollow: "🐾 跟随", petRelease: "🍃 放生",
            confirmRelease: "确定要让 {n} 回归森林吗？",
            cat_outfit: "👗 传说神装", cat_shoe: "👟 疾风神鞋", cat_hair: "💇‍♀️ 幻彩发型", cat_pet: "🐾 圣兽伙伴", cat_supply: "🍎 补给物资",
            hint: "键盘上下移动，空格/回车选择答案",
            shopTitle: "🎪 奇幻嘉年华商店",
            buyFood: "购买了宠物饼干！🍖+5",
            labelLevel: "等级",
            btnNewGame: "新游戏",
            confirmNewGame: "确定要抹掉所有进度重新开始吗？"
        },
        en: {
            nextReq: "🌼 Need: 🌸{f} + 💰{c}", maxL: "Max Level", confirmBuy: "Buy {n} for 💰{p}?",
            correct: "✨ Correct! +10c +1f", wrong: "❌ Wrong! Was {a}",
            petLimit: "Capacity full! (Max: {m})", rewardPet: "🎁 Level up bonus! Free pet: {n}!",
            petHome: "🏠 Stay", petFollow: "🐾 Follow", petRelease: "🍃 Free",
            confirmRelease: "Are you sure to release {n}?",
            cat_outfit: "👗 Epic Outfits", cat_shoe: "👟 Swift Boots", cat_hair: "💇‍♀️ Magic Hair", cat_pet: "🐾 Holy Pets", cat_supply: "🍎 Supplies",
            hint: "Use Arrows to move, Space/Enter to select",
            shopTitle: "🎪 Fantasy Carnival Shop",
            buyFood: "Bought Pet Biscuits! 🍖+5",
            labelLevel: "Level",
            btnNewGame: "New Game",
            confirmNewGame: "Are you sure you want to erase all progress and start over?"
        }
    };

    // ========== ENGLISH QUESTIONS DATABASE ==========
    const EnglishQuestions = [
{ id: "eng_y3_L1_001", level: 1, category: "spelling", question: "Which word is spelled correctly: 'The sun is very ____ today.'", options: ["hot", "hott", "hotte", "hat"], answer: "hot", explanation: "Hot is a simple CVC (consonant-vowel-consonant) word." },
    { id: "eng_y3_L1_002", level: 1, category: "punctuation", question: "Which sentence ends with the correct punctuation mark?", options: ["I like apples?", "I like apples!", "I like apples.", "I like apples,"], answer: "I like apples.", explanation: "A simple statement ends with a full stop." },
    { id: "eng_y3_L1_003", level: 1, category: "grammar", question: "Choose the right word: 'One dog ____ barking.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "We use 'is' for one thing (singular)." },
    { id: "eng_y3_L1_004", level: 1, category: "spelling", question: "Find the correctly spelled word: 'I have a ____ cat.'", options: ["blak", "black", "blaick", "blake"], answer: "black", explanation: "Black ends with the 'ck' sound." },
    { id: "eng_y3_L1_005", level: 1, category: "punctuation", question: "Which word needs a capital letter: 'my name is sam.'", options: ["my", "name", "is", "my and sam"], answer: "my and sam", explanation: "The start of a sentence and a person's name both need capital letters." },
    { id: "eng_y3_L1_006", level: 1, category: "grammar", question: "Fill in the blank: 'The birds ____ flying.'", options: ["is", "am", "are", "was"], answer: "are", explanation: "'Birds' is plural (more than one), so we use 'are'." },
    { id: "eng_y3_L1_007", level: 1, category: "spelling", question: "Identify the correct spelling: 'Can I have ____ cake?'", options: ["sum", "some", "som", "sone"], answer: "some", explanation: "Some is a common high-frequency word." },
    { id: "eng_y3_L1_008", level: 1, category: "punctuation", question: "Which is a question?", options: ["It is raining.", "Stop that now!", "Can I play?", "I am happy."], answer: "Can I play?", explanation: "Questions ask for information and end with a question mark." },
    { id: "eng_y3_L1_009", level: 1, category: "grammar", question: "Which word makes sense: 'I ____ to school every day.'", options: ["walk", "walks", "walking", "walked"], answer: "walk", explanation: "With 'I', we use the base form 'walk' for daily habits." },
    { id: "eng_y3_L1_010", level: 1, category: "spelling", question: "What is the correct spelling: 'I sit on a ____.'", options: ["mat", "matt", "mate", "met"], answer: "mat", explanation: "Mat is spelled with a short 'a' sound." },
    { id: "eng_y3_L1_011", level: 1, category: "punctuation", question: "Select the correct sentence:", options: ["Dad is home", "dad is home.", "Dad is home.", "dad Is Home"], answer: "Dad is home.", explanation: "Sentences need a capital at the start and a full stop at the end." },
    { id: "eng_y3_L1_012", level: 1, category: "grammar", question: "Pick the correct word: 'Look at ____ big truck!'", options: ["that", "those", "these", "them"], answer: "that", explanation: "Use 'that' for one thing (singular) that is over there." },
    { id: "eng_y3_L1_013", level: 1, category: "spelling", question: "Correct the spelling: 'She is my ____.'", options: ["frend", "friend", "freind", "frind"], answer: "friend", explanation: "Remember 'i' before 'e' except after 'c' in friend." },
    { id: "eng_y3_L1_014", level: 1, category: "punctuation", question: "Which letter should be a capital: 'we went to sydney.'", options: ["w", "s", "w and s", "none"], answer: "w and s", explanation: "'We' starts the sentence and 'Sydney' is a city name." },
    { id: "eng_y3_L1_015", level: 1, category: "grammar", question: "Choose the best word: 'The apple is ____ the table.'", options: ["on", "under", "in", "between"], answer: "on", explanation: "Apples usually sit 'on' a table." },
    { id: "eng_y3_L1_016", level: 1, category: "spelling", question: "Which is correct: 'The ____ is blue.'", options: ["sky", "skie", "skye", "skai"], answer: "sky", explanation: "Sky ends with the letter 'y' making the long 'i' sound." },
    { id: "eng_y3_L1_017", level: 1, category: "punctuation", question: "Where does the question mark go: 'How are you_'", options: ["At the start", "After How", "At the end", "No question mark"], answer: "At the end", explanation: "Question marks always go at the very end of the sentence." },
    { id: "eng_y3_L1_018", level: 1, category: "grammar", question: "Select the right one: 'A boy ____ running.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "'A boy' is singular, so we use 'is'." },
    { id: "eng_y3_L1_019", level: 1, category: "spelling", question: "Spell the number: 'I have ____ hands.'", options: ["to", "too", "two", "tow"], answer: "two", explanation: "The number 2 is spelled 'two'." },
    { id: "eng_y3_L1_020", level: 1, category: "punctuation", question: "Which is correct?", options: ["stop!", "Stop!", "Stop", "stop"], answer: "Stop!", explanation: "An exclamation starts with a capital and ends with an exclamation mark." },
    { id: "eng_y3_L2_021", level: 2, category: "spelling", question: "Which word is spelled correctly: 'I have a ____ nose.'", options: ["runy", "runney", "runnie", "runny"], answer: "runny", explanation: "When a short vowel word ends in a consonant, we often double the consonant before adding 'y'." },
    { id: "eng_y3_L2_022", level: 2, category: "punctuation", question: "Which sentence uses the correct capital letters?", options: ["my Birthday is in march.", "My birthday is in March.", "My Birthday is in march.", "my birthday is in March."], answer: "My birthday is in March.", explanation: "Start of a sentence and months of the year (March) always need capitals." },
    { id: "eng_y3_L2_023", level: 2, category: "grammar", question: "Choose the correct word: 'The children ____ playing outside yesterday.'", options: ["is", "are", "was", "were"], answer: "were", explanation: "'Children' is plural and 'yesterday' is past tense, so we use 'were'." },
    { id: "eng_y3_L2_024", level: 2, category: "spelling", question: "Find the correctly spelled word: 'He is a very ____ boy.'", options: ["kind", "kynd", "kined", "kinnd"], answer: "kind", explanation: "Kind is a common word where the 'i' makes a long sound." },
    { id: "eng_y3_L2_025", level: 2, category: "punctuation", question: "Which mark should go at the end: 'Will you help me_'", options: [".", "!", "?", ","], answer: "?", explanation: "This is a question starting with 'Will', so it needs a question mark." },
    { id: "eng_y3_L2_026", level: 2, category: "grammar", question: "Select the right word: 'She ____ a beautiful song last night.'", options: ["sing", "sings", "sang", "singed"], answer: "sang", explanation: "'Sang' is the irregular past tense of 'sing'." },
    { id: "eng_y3_L2_027", level: 2, category: "spelling", question: "Identify the correct spelling: 'We saw a ____ in the park.'", options: ["rabit", "rabbit", "rabbitt", "rabbitte"], answer: "rabbit", explanation: "Rabbit is spelled with a double 'b'." },
    { id: "eng_y3_L2_028", level: 2, category: "punctuation", question: "Which sentence has the correct full stop?", options: ["I am. eight years old", "I am eight years old.", "I. am eight years old", "I am eight years. old"], answer: "I am eight years old.", explanation: "The full stop goes at the very end of the complete thought." },
    { id: "eng_y3_L2_029", level: 2, category: "grammar", question: "Fill in the blank: 'There ____ many stars in the sky.'", options: ["is", "are", "am", "was"], answer: "are", explanation: "'Many stars' is plural, so we use 'are'." },
    { id: "eng_y3_L2_030", level: 2, category: "spelling", question: "What is the correct spelling for '11'?", options: ["eleven", "aleven", "elevin", "eleivn"], answer: "eleven", explanation: "Eleven is the standard spelling for the number 11." },
    { id: "eng_y3_L2_031", level: 2, category: "punctuation", question: "Pick the correct sentence:", options: ["where is the Cat?", "Where is the cat?", "where is the cat", "Where is the Cat."], answer: "Where is the cat?", explanation: "Capitalise the first word and use a question mark for a question." },
    { id: "eng_y3_L2_032", level: 2, category: "grammar", question: "Choose the best word: 'I ____ like to eat peas.'", options: ["does not", "do not", "am not", "is not"], answer: "do not", explanation: "With 'I', we use 'do not' (or don't)." },
    { id: "eng_y3_L2_033", level: 2, category: "spelling", question: "Correct the spelling: 'He is very ____.'", options: ["strong", "strowng", "stronge", "strongue"], answer: "strong", explanation: "Strong is the correct spelling." },
    { id: "eng_y3_L2_034", level: 2, category: "punctuation", question: "Which name should have a capital letter: 'my dog is called rover.'", options: ["dog", "rover", "called", "is"], answer: "rover", explanation: "Names of pets (Rover) are proper nouns and need capital letters." },
    { id: "eng_y3_L2_035", level: 2, category: "grammar", question: "Which word fits best: 'The pencil is ____ the box.'", options: ["inside", "between", "on top", "underneath"], answer: "inside", explanation: "If a pencil is 'in' the box, it is 'inside'." },
    { id: "eng_y3_L2_036", level: 2, category: "spelling", question: "Which is correct: 'The ____ is very tall.'", options: ["tree", "tre", "treee", "trea"], answer: "tree", explanation: "Tree is spelled with a double 'e'." },
    { id: "eng_y3_L2_037", level: 2, category: "punctuation", question: "Which sentence uses an exclamation mark correctly?", options: ["Watch out!", "What is that!", "I am home!", "Both 'Watch out!' and 'I am home!' can be correct."], answer: "Both 'Watch out!' and 'I am home!' can be correct.", explanation: "Exclamation marks are used for warnings or excitement." },
    { id: "eng_y3_L2_038", level: 2, category: "grammar", question: "Select the right word: 'We ____ our lunch at 12 o'clock.'", options: ["eat", "eats", "eating", "ate"], answer: "eat", explanation: "For a general habit or fact with 'We', we use 'eat'." },
    { id: "eng_y3_L2_039", level: 2, category: "spelling", question: "Identify the correct spelling: 'The opposite of small is ____.'", options: ["large", "lardge", "larrge", "larj"], answer: "large", explanation: "Large is spelled with a 'ge' at the end." },
    { id: "eng_y3_L2_040", level: 2, category: "punctuation", question: "Which sentence is written correctly?", options: ["I love Pizza", "i love pizza.", "I love pizza.", "I Love Pizza."], answer: "I love pizza.", explanation: "Capital 'I', common noun 'pizza' (no capital), and a full stop." },
    { id: "eng_y3_L3_041", level: 3, category: "spelling", question: "Which word is spelled correctly: 'I need to ____ a letter.'", options: ["rit", "write", "right", "wryt"], answer: "write", explanation: "'Write' has a silent 'w' and is used for composing text." },
    { id: "eng_y3_L3_042", level: 3, category: "punctuation", question: "Choose the correct contraction for 'do not':", options: ["dont", "do'nt", "don't", "d'ont"], answer: "don't", explanation: "The apostrophe replaces the missing 'o' in 'not'." },
    { id: "eng_y3_L3_043", level: 3, category: "grammar", question: "Select the correct word: 'My mum and ____ went to the shop.'", options: ["me", "I", "my", "mine"], answer: "I", explanation: "Use 'I' when you are the subject of the sentence (the one doing the action)." },
    { id: "eng_y3_L3_044", level: 3, category: "spelling", question: "What is the plural of 'baby'?", options: ["babys", "babyes", "babies", "baby's"], answer: "babies", explanation: "For words ending in a consonant + 'y', change 'y' to 'i' and add 'es'." },
    { id: "eng_y3_L3_045", level: 3, category: "punctuation", question: "Which sentence uses a comma correctly to separate items?", options: ["I like red blue, and green.", "I like red, blue and green.", "I like, red blue and green.", "I, like red blue and green."], answer: "I like red, blue and green.", explanation: "Commas separate the first few items in a list." },
    { id: "eng_y3_L3_046", level: 3, category: "grammar", question: "Choose the correct connecting word: 'It was sunny, ____ we went for a walk.'", options: ["but", "so", "because", "or"], answer: "so", explanation: "'So' shows the result of it being sunny." },
    { id: "eng_y3_L3_047", level: 3, category: "spelling", question: "Which is the correct spelling for something you use to eat?", options: ["nife", "knife", "knif", "nyfe"], answer: "knife", explanation: "Knife has a silent 'k' at the beginning." },
    { id: "eng_y3_L3_048", level: 3, category: "punctuation", question: "Which word needs a capital letter: 'we are visiting grandma on sunday.'", options: ["grandma", "sunday", "we", "we and sunday"], answer: "we and sunday", explanation: "The start of a sentence and days of the week always need capitals." },
    { id: "eng_y3_L3_049", level: 3, category: "grammar", question: "Identify the past tense: 'He ____ his breakfast quickly.'", options: ["eat", "eats", "ate", "eating"], answer: "ate", explanation: "'Ate' is the irregular past tense of 'eat'." },
    { id: "eng_y3_L3_050", level: 3, category: "spelling", question: "Which word is spelled correctly: 'The ____ is very cold today.'", options: ["wether", "whether", "weather", "waether"], answer: "weather", explanation: "Weather (rain, sun, snow) is spelled with 'ea'." },
    { id: "eng_y3_L3_051", level: 3, category: "punctuation", question: "Choose the correct contraction for 'cannot':", options: ["cann't", "cant", "can't", "c'ant"], answer: "can't", explanation: "The apostrophe replaces the 'no' in 'cannot'." },
    { id: "eng_y3_L3_052", level: 3, category: "grammar", question: "Pick the correct word: 'The flowers smell ____.'", options: ["sweet", "sweetly", "sweets", "sweeter"], answer: "sweet", explanation: "After 'smell', we use an adjective like 'sweet' to describe the subject." },
    { id: "eng_y3_L3_053", level: 3, category: "spelling", question: "What is the plural of 'bus'?", options: ["buss", "bussies", "buses", "bus's"], answer: "buses", explanation: "Words ending in 's' add 'es' to become plural." },
    { id: "eng_y3_L3_054", level: 3, category: "punctuation", question: "Which sentence is a question?", options: ["I am thirsty.", "Help me please!", "How old are you?", "Go to bed."], answer: "How old are you?", explanation: "Questions start with words like 'How' and end with a question mark." },
    { id: "eng_y3_L3_055", level: 3, category: "grammar", question: "Select the correct word: 'This is ____ book.'", options: ["my", "me", "I", "mine"], answer: "my", explanation: "'My' is a possessive adjective used before a noun (book)." },
    { id: "eng_y3_L3_056", level: 3, category: "spelling", question: "Identify the correctly spelled word: 'I have ____ dollars.'", options: ["eight", "eite", "aight", "eght"], answer: "eight", explanation: "The number 8 is spelled 'eight'." },
    { id: "eng_y3_L3_057", level: 3, category: "punctuation", question: "Which sentence has the correct exclamation mark?", options: ["Wow! That is amazing.", "Wow that is amazing!", "Wow! That is amazing!", "All of the above can be used depending on feelings."], answer: "All of the above can be used depending on feelings.", explanation: "Exclamations show strong emotion and can be used after interjections like 'Wow' or at the end." },
    { id: "eng_y3_L3_058", level: 3, category: "grammar", question: "Choose the best word: 'The dog ran ____ the road.'", options: ["across", "through", "between", "on top"], answer: "across", explanation: "You move from one side to the other 'across' a road." },
    { id: "eng_y3_L3_059", level: 3, category: "spelling", question: "Find the spelling error: 'The teatcher is very kind.'", options: ["teatcher", "very", "kind", "none"], answer: "teatcher", explanation: "The correct spelling is 'teacher'." },
    { id: "eng_y3_L3_060", level: 3, category: "punctuation", question: "Which sentence uses the correct full stop?", options: ["I. see the moon", "I see the moon.", "I see the. moon", "I see. the moon"], answer: "I see the moon.", explanation: "The full stop ends the sentence." },
    { id: "eng_y3_L4_061", level: 4, category: "spelling", question: "Which word is spelled correctly: 'I can ____ the music.'", options: ["hear", "here", "heer", "heare"], answer: "hear", explanation: "You 'hear' with your 'ear'. 'Here' refers to a place." },
    { id: "eng_y3_L4_062", level: 4, category: "punctuation", question: "Choose the correct contraction for 'I am':", options: ["Iam", "I'am", "I'm", "Im"], answer: "I'm", explanation: "The apostrophe replaces the letter 'a' in 'am'." },
    { id: "eng_y3_L4_063", level: 4, category: "grammar", question: "Select the correct word: 'A rabbit is ____ than a turtle.'", options: ["fast", "faster", "fastest", "fastly"], answer: "faster", explanation: "When comparing two things, we usually add 'er' to the adjective." },
    { id: "eng_y3_L4_064", level: 4, category: "spelling", question: "Find the correctly spelled word: 'The sky is very ____ today.'", options: ["cleer", "clear", "cleare", "clere"], answer: "clear", explanation: "Clear is spelled with 'ea'." },
    { id: "eng_y3_L4_065", level: 4, category: "punctuation", question: "Which sentence uses an apostrophe to show belonging?", options: ["It's a sunny day.", "The girl's hat is red.", "Don't run inside.", "I'm going home."], answer: "The girl's hat is red.", explanation: "The apostrophe in 'girl's' shows that the hat belongs to the girl." },
    { id: "eng_y3_L4_066", level: 4, category: "grammar", question: "Choose the correct word: 'We ____ to the beach last Sunday.'", options: ["go", "goes", "going", "went"], answer: "went", explanation: "'Last Sunday' means the action happened in the past. 'Went' is the past tense of 'go'." },
    { id: "eng_y3_L4_067", level: 4, category: "spelling", question: "Identify the correct spelling: 'I ate a ____ for lunch.'", options: ["sannwich", "sandwich", "sandwitch", "sanwich"], answer: "sandwich", explanation: "Remember there is a 'd' in the middle of sandwich." },
    { id: "eng_y3_L4_068", level: 4, category: "punctuation", question: "Which sentence has the correct question mark?", options: ["I wonder if it will rain?", "Can you play today?", "Tell me your name?", "The sun is hot?"], answer: "Can you play today?", explanation: "A direct question that expects an answer needs a question mark." },
    { id: "eng_y3_L4_069", level: 4, category: "grammar", question: "Fill in the blank: 'These apples ____ very sweet.'", options: ["is", "am", "are", "was"], answer: "are", explanation: "'These apples' is plural, so we use 'are'." },
    { id: "eng_y3_L4_070", level: 4, category: "spelling", question: "What is the correct spelling: 'The ____ was very loud.'", options: ["noice", "noise", "noyse", "noisy"], answer: "noise", explanation: "Noise is the noun form, spelled with 'oi'." },
    { id: "eng_y3_L4_071", level: 4, category: "punctuation", question: "Pick the correct sentence:", options: ["i like sydney in the Summer.", "I like Sydney in the summer.", "I like sydney in the summer.", "I like Sydney in the Summer."], answer: "I like Sydney in the summer.", explanation: "Names of cities are capitalised, but seasons (summer) usually are not." },
    { id: "eng_y3_L4_072", level: 4, category: "grammar", question: "Choose the best word: 'She is the ____ girl in the class.'", options: ["tall", "taller", "tallest", "talls"], answer: "tallest", explanation: "When comparing more than two, we use the 'est' form." },
    { id: "eng_y3_L4_073", level: 4, category: "spelling", question: "Correct the spelling: 'Please ____ for me.'", options: ["wait", "weight", "wate", "waite"], answer: "wait", explanation: "'Wait' means to stay in one place. 'Weight' is how heavy something is." },
    { id: "eng_y3_L4_074", level: 4, category: "punctuation", question: "Which word needs a capital letter: 'last tuesday, we went to the zoo.'", options: ["last", "tuesday", "zoo", "last and tuesday"], answer: "last and tuesday", explanation: "Capitalise the start of the sentence and the days of the week." },
    { id: "eng_y3_L4_075", level: 4, category: "grammar", question: "Which word fits best: 'The cat hid ____ the bed.'", options: ["under", "between", "on", "up"], answer: "under", explanation: "Cats often hide in the space beneath a bed." },
    { id: "eng_y3_L4_076", level: 4, category: "spelling", question: "Which is correct: 'The ____ has seven days.'", options: ["week", "weak", "weke", "weake"], answer: "week", explanation: "A 'week' is 7 days. 'Weak' means not strong." },
    { id: "eng_y3_L4_077", level: 4, category: "punctuation", question: "Which sentence uses commas correctly in a list?", options: ["I need a pen, a ruler and paper.", "I need a pen, a ruler, and, paper.", "I, need a pen a ruler and paper.", "I need a pen a ruler, and paper."], answer: "I need a pen, a ruler and paper.", explanation: "Commas are used to separate the items before the 'and'." },
    { id: "eng_y3_L4_078", level: 4, category: "grammar", question: "Select the right word: 'They ____ their breakfast already.'", options: ["have finished", "has finished", "is finished", "finishing"], answer: "have finished", explanation: "With 'They', we use 'have' to show a completed action." },
    { id: "eng_y3_L4_079", level: 4, category: "spelling", question: "Identify the correct spelling: 'The ____ is very shiny.'", options: ["mettal", "metal", "mettle", "metle"], answer: "metal", explanation: "Metal is spelled with one 't'." },
    { id: "eng_y3_L4_080", level: 4, category: "punctuation", question: "Which sentence is correct?", options: ["Where are my shoes.", "where are my shoes?", "Where are my shoes?", "Where are my Shoes?"], answer: "Where are my shoes?", explanation: "Capitalise the start, use a question mark, and 'shoes' is a common noun." },
    { id: "eng_y3_L5_081", level: 5, category: "spelling", question: "Which word is spelled correctly: 'The tree has lost all its ____.'", options: ["leafs", "leaves", "leavs", "leafes"], answer: "leaves", explanation: "For many words ending in 'f', change the 'f' to a 'v' and add 'es' for plural." },
    { id: "eng_y3_L5_082", level: 5, category: "punctuation", question: "Which sentence uses an apostrophe correctly for 'do not'?", options: ["I dont' like peas.", "I do'nt like peas.", "I don't like peas.", "I d'ont like peas."], answer: "I don't like peas.", explanation: "The apostrophe in 'don't' goes between the 'n' and 't' to replace the 'o'." },
    { id: "eng_y3_L5_083", level: 5, category: "grammar", question: "What is the opposite of 'heavy'?", options: ["small", "light", "thin", "soft"], answer: "light", explanation: "'Light' is the antonym (opposite) of 'heavy'." },
    { id: "eng_y3_L5_084", level: 5, category: "spelling", question: "Find the correctly spelled word: 'I ____ a new toy today.'", options: ["brought", "bought", "boughte", "bort"], answer: "bought", explanation: "'Bought' is the past tense of 'buy'. 'Brought' is the past tense of 'bring'." },
    { id: "eng_y3_L5_085", level: 5, category: "punctuation", question: "Which sentence uses a capital letter for a proper noun correctly?", options: ["We are going to the Park.", "My friend is from Italy.", "The Boy is tall.", "I like eating Apples."], answer: "My friend is from Italy.", explanation: "Country names like 'Italy' are proper nouns and must be capitalised." },
    { id: "eng_y3_L5_086", level: 5, category: "grammar", question: "Choose the correct word: 'The mouse ran ____ the hole.'", options: ["through", "between", "over", "into"], answer: "into", explanation: "We use 'into' to show movement towards the inside of something." },
    { id: "eng_y3_L5_087", level: 5, category: "spelling", question: "Identify the correct spelling: 'The ____ was very funny.'", options: ["storry", "story", "storey", "stori"], answer: "story", explanation: "A tale or narrative is spelled 'story'." },
    { id: "eng_y3_L5_088", level: 5, category: "punctuation", question: "Which punctuation is missing: 'Wait_ I forgot my bag!'", options: [".", "!", "?", ","], answer: "!", explanation: "An exclamation mark after 'Wait' shows urgency or strong feeling." },
    { id: "eng_y3_L5_089", level: 5, category: "grammar", question: "Select the correct word: 'There are ____ many people here.'", options: ["to", "too", "two", "tow"], answer: "too", explanation: "'Too' means an excessive amount or 'also'." },
    { id: "eng_y3_L5_090", level: 5, category: "spelling", question: "What is the correct spelling: 'I can ride a ____.'", options: ["bisicle", "bycicle", "bicycle", "bisycle"], answer: "bicycle", explanation: "Bicycle starts with 'bi' (meaning two) and 'cycle' (meaning wheel)." },
    { id: "eng_y3_L5_091", level: 5, category: "punctuation", question: "Which sentence has the correct commas?", options: ["Monday, Tuesday and Wednesday are school days.", "Monday Tuesday, and Wednesday are school days.", "Monday Tuesday and Wednesday, are school days.", "Monday, Tuesday, and, Wednesday are school days."], answer: "Monday, Tuesday and Wednesday are school days.", explanation: "Use a comma to separate the first two items in a list of three." },
    { id: "eng_y3_L5_092", level: 5, category: "grammar", question: "Choose the best word: 'She ____ a letter to her friend.'", options: ["write", "wrote", "writed", "writing"], answer: "wrote", explanation: "'Wrote' is the irregular past tense of 'write'." },
    { id: "eng_y3_L5_093", level: 5, category: "spelling", question: "Correct the spelling: 'I am ____ to see you.'", options: ["hapy", "happie", "happy", "happey"], answer: "happy", explanation: "Happy is spelled with a double 'p'." },
    { id: "eng_y3_L5_094", level: 5, category: "punctuation", question: "Which word needs a capital letter: 'we went to the blue mountains.'", options: ["we", "blue", "mountains", "All of the above"], answer: "All of the above", explanation: "'We' starts the sentence, and 'Blue Mountains' is a specific geographic name." },
    { id: "eng_y3_L5_095", level: 5, category: "grammar", question: "Which word fits best: 'The cake was ____ by my sister.'", options: ["make", "made", "maked", "making"], answer: "made", explanation: "'Made' is the past participle used here to show who performed the action." },
    { id: "eng_y3_L5_096", level: 5, category: "spelling", question: "Which is correct: 'The ____ of the class is empty.'", options: ["frunt", "front", "froant", "fronte"], answer: "front", explanation: "Front is spelled with an 'o'." },
    { id: "eng_y3_L5_097", level: 5, category: "punctuation", question: "Which sentence uses the apostrophe to show ownership?", options: ["It's very cold.", "The cat's tail is long.", "They're coming over.", "I'm eight."], answer: "The cat's tail is long.", explanation: "The apostrophe in 'cat's' shows that the tail belongs to the cat." },
    { id: "eng_y3_L5_098", level: 5, category: "grammar", question: "Select the right word: 'Please be ____ when you cross the road.'", options: ["careful", "carefully", "careless", "caring"], answer: "careful", explanation: "We use the adjective 'careful' to describe how someone should be." },
    { id: "eng_y3_L5_099", level: 5, category: "spelling", question: "Identify the correct spelling: 'The giant was very ____.'", options: ["strong", "strongue", "strowng", "stronge"], answer: "strong", explanation: "Strong is the standard spelling." },
    { id: "eng_y3_L5_100", level: 5, category: "punctuation", question: "Which is correct?", options: ["“Hello,” said Mum.", "“Hello” said Mum.", "“Hello,” Said mum.", "hello said Mum."], answer: "“Hello,” said Mum.", explanation: "Direct speech starts with a capital, uses quotation marks, and a comma before the closing quote if the sentence continues." },
    { id: "eng_y3_L6_101", level: 6, category: "spelling", question: "Which word is spelled correctly: 'The boy is ____ down the street.'", options: ["runing", "running", "runing", "runen"], answer: "running", explanation: "For short vowel words ending in a consonant, double the consonant before adding 'ing'." },
    { id: "eng_y3_L6_102", level: 6, category: "punctuation", question: "Which sentence uses the correct apostrophe for 'it is'?", options: ["Its' a beautiful day.", "Its a beautiful day.", "It's a beautiful day.", "I'ts a beautiful day."], answer: "It's a beautiful day.", explanation: "It's is the contraction for 'it is'. 'Its' without the apostrophe shows possession." },
    { id: "eng_y3_L6_103", level: 6, category: "grammar", question: "Select the correct word: 'Neither of the boys ____ here today.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "When using 'neither', the verb should be singular ('is')." },
    { id: "eng_y3_L6_104", level: 6, category: "spelling", question: "Find the correctly spelled word: 'I ____ to the party yesterday.'", options: ["cam", "came", "comm", "camme"], answer: "came", explanation: "Came is the past tense of come, using the long 'a' sound with a silent 'e'." },
    { id: "eng_y3_L6_105", level: 6, category: "punctuation", question: "Where should the comma go: 'If it rains ____ we will stay inside.'", options: ["After rains", "After we", "After will", "No comma needed"], answer: "After rains", explanation: "Use a comma after an introductory phrase to show a pause." },
    { id: "eng_y3_L6_106", level: 6, category: "grammar", question: "Choose the correct word: 'I ____ see the moon behind the clouds.'", options: ["could not", "can not", "does not", "did not"], answer: "could not", explanation: "Could not is used for past ability or possibility in this context." },
    { id: "eng_y3_L6_107", level: 6, category: "spelling", question: "Identify the correct spelling: 'The ____ was very loud.'", options: ["thundar", "thunder", "thundor", "thundre"], answer: "thunder", explanation: "Thunder ends with 'er'." },
    { id: "eng_y3_L6_108", level: 6, category: "punctuation", question: "Which sentence has the correct question mark?", options: ["Can you tell me what time it is?", "I asked him what time it is?", "Please tell me the time?", "The time is three o'clock?"], answer: "Can you tell me what time it is?", explanation: "Direct questions starting with 'Can' need a question mark." },
    { id: "eng_y3_L6_109", level: 6, category: "grammar", question: "Fill in the blank: 'The cat licked ____ paw.'", options: ["it's", "its", "its'", "it"], answer: "its", explanation: "Its is the possessive form (belonging to it). No apostrophe is needed." },
    { id: "eng_y3_L6_110", level: 6, category: "spelling", question: "What is the correct spelling: 'I am ____ to go.'", options: ["redy", "ready", "reedy", "readie"], answer: "ready", explanation: "Ready uses the 'ea' vowel combination." },
    { id: "eng_y3_L6_111", level: 6, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["He said, \"I am hungry.\"", "He said, I am hungry.", "He said \"I am hungry\".", "He said, \"i am hungry.\""], answer: "He said, \"I am hungry.\"", explanation: "Quotation marks surround the spoken words, which start with a capital letter." },
    { id: "eng_y3_L6_112", level: 6, category: "grammar", question: "Choose the best word: 'He ____ to the store every morning.'", options: ["go", "goes", "gone", "going"], answer: "goes", explanation: "For 'he', use the third-person singular form 'goes'." },
    { id: "eng_y3_L6_113", level: 6, category: "spelling", question: "Correct the spelling: 'The ____ is very green.'", options: ["grass", "gras", "grasse", "grase"], answer: "grass", explanation: "Grass is spelled with a double 's'." },
    { id: "eng_y3_L6_114", level: 6, category: "punctuation", question: "Which word needs a capital letter: 'we visited the harbour bridge.'", options: ["we", "harbour", "bridge", "All of the above"], answer: "All of the above", explanation: "'We' starts the sentence, and 'Harbour Bridge' is a specific landmark." },
    { id: "eng_y3_L6_115", level: 6, category: "grammar", question: "Which word fits best: 'The bird sat ____ the branch.'", options: ["on", "under", "in", "between"], answer: "on", explanation: "Birds typically sit on top of branches." },
    { id: "eng_y3_L6_116", level: 6, category: "spelling", question: "Which is correct: 'The ____ is very bright.'", options: ["sunn", "sun", "son", "sone"], answer: "sun", explanation: "The star in our solar system is the 'sun'. 'Son' is a male child." },
    { id: "eng_y3_L6_117", level: 6, category: "punctuation", question: "Which sentence uses commas correctly?", options: ["I have a dog, a cat, and a bird.", "I have a dog a cat, and a bird.", "I, have a dog a cat and a bird.", "I have a dog, a cat and a bird."], answer: "I have a dog, a cat and a bird.", explanation: "In Australian English (NAPLAN style), we typically use a comma to separate the first items but not usually before 'and' unless needed for clarity." },
    { id: "eng_y3_L6_118", level: 6, category: "grammar", question: "Select the right word: 'They ____ their homework already.'", options: ["did", "done", "doed", "doing"], answer: "did", explanation: "Did is the past tense of do." },
    { id: "eng_y3_L6_119", level: 6, category: "spelling", question: "Identify the correct spelling: 'The ____ was very small.'", options: ["mous", "mouse", "mowse", "mowce"], answer: "mouse", explanation: "Mouse is the standard spelling." },
    { id: "eng_y3_L6_120", level: 6, category: "punctuation", question: "Which is correct?", options: ["Stop! cried the girl.", "“Stop!” cried the girl.", "“stop!” Cried the girl.", "Stop! Cried the girl."], answer: "“Stop!” cried the girl.", explanation: "Direct speech should be in quotation marks. Since the sentence continues with 'cried', that word is not capitalised." },
    { id: "eng_y3_L7_121", level: 7, category: "spelling", question: "Which word is spelled correctly: 'The heavy rain ____ yesterday.'", options: ["stoped", "stopped", "stopt", "stopping"], answer: "stopped", explanation: "For short vowel words ending in a single consonant, double the consonant before adding 'ed'." },
    { id: "eng_y3_L7_122", level: 7, category: "grammar", question: "Choose the correct word: 'This secret is just between you and ____.'", options: ["I", "me", "my", "mine"], answer: "me", explanation: "'Me' is the correct object pronoun to use after a preposition like 'between'." },
    { id: "eng_y3_L7_123", level: 7, category: "punctuation", question: "Which sentence uses the apostrophe correctly for possession?", options: ["The bird's wing was broken.", "The birds' wing was broken.", "The birds wing's was broken.", "The birds wing was broken."], answer: "The bird's wing was broken.", explanation: "Use an apostrophe and 's' to show that something belongs to a singular noun (one bird)." },
    { id: "eng_y3_L7_124", level: 7, category: "spelling", question: "Identify the correctly spelled word: 'I am ____ to see the show.'", options: ["exited", "excited", "eggcited", "excitid"], answer: "excited", explanation: "Excited is the standard spelling, starting with 'ex'." },
    { id: "eng_y3_L7_125", level: 7, category: "punctuation", question: "Which punctuation mark is missing: 'I have a red_ blue and green shirt.'", options: [".", ",", "!", "?"], answer: ",", explanation: "A comma is used to separate items in a list." },
    { id: "eng_y3_L7_126", level: 7, category: "grammar", question: "Select the correct word: 'He ____ not want to go to the park.'", options: ["do", "does", "doing", "didnt"], answer: "does", explanation: "For singular third-person subjects (he/she/it), we use 'does'." },
    { id: "eng_y3_L7_127", level: 7, category: "spelling", question: "What is the correct plural of 'fly'?", options: ["flys", "flyes", "flies", "fly's"], answer: "flies", explanation: "Change 'y' to 'i' and add 'es' for words ending in consonant + y." },
    { id: "eng_y3_L7_128", level: 7, category: "grammar", question: "Which sentence is a command?", options: ["Can you sit down?", "Please sit down.", "He is sitting down.", "I like to sit down."], answer: "Please sit down.", explanation: "An imperative sentence (command) gives a direct instruction." },
    { id: "eng_y3_L7_129", level: 7, category: "grammar", question: "Choose the best word: 'The water was ____ cold to swim in.'", options: ["to", "two", "too", "tow"], answer: "too", explanation: "'Too' means an excessive amount or 'also'." },
    { id: "eng_y3_L7_130", level: 7, category: "spelling", question: "Correct the spelling: 'We went to the ____ to buy bread.'", options: ["marcket", "market", "markit", "markette"], answer: "market", explanation: "Market is the correct spelling for a place to buy goods." },
    { id: "eng_y3_L7_131", level: 7, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["\"Look!\" shouted Sam.", "Look! shouted Sam.", "\"Look!\" Shouted Sam.", "Look! \"shouted Sam.\""], answer: "\"Look!\" shouted Sam.", explanation: "Quotation marks enclose the exact words spoken." },
    { id: "eng_y3_L7_132", level: 7, category: "grammar", question: "Choose the correct word: 'The ____ were grazing in the field.'", options: ["sheep", "sheeps", "sheepes", "sheeps'"], answer: "sheep", explanation: "'Sheep' is the same in both singular and plural forms." },
    { id: "eng_y3_L7_133", level: 7, category: "spelling", question: "Find the spelling error: 'I will be there in a minit.'", options: ["there", "minit", "will", "none"], answer: "minit", explanation: "The correct spelling is 'minute'." },
    { id: "eng_y3_L7_134", level: 7, category: "punctuation", question: "Which word needs a capital letter: 'next monday is a holiday.'", options: ["next", "monday", "holiday", "next and monday"], answer: "next and monday", explanation: "Capitalise the start of the sentence and days of the week." },
    { id: "eng_y3_L7_135", level: 7, category: "grammar", question: "Which word fits best: 'I am taller ____ my brother.'", options: ["then", "than", "that", "them"], answer: "than", explanation: "Use 'than' for making comparisons." },
    { id: "eng_y3_L7_136", level: 7, category: "spelling", question: "Identify the correct spelling: 'The ____ is very beautiful.'", options: ["flowar", "flower", "flour", "flowre"], answer: "flower", explanation: "A plant bloom is spelled 'flower'." },
    { id: "eng_y3_L7_137", level: 7, category: "punctuation", question: "Which sentence has the correct full stop?", options: ["Wait for me.", "Wait. for me", "Wait for. me", "Wait for me"], answer: "Wait for me.", explanation: "The full stop marks the end of the thought." },
    { id: "eng_y3_L7_138", level: 7, category: "grammar", question: "Select the right word: 'They ____ their lunch outside today.'", options: ["eated", "ate", "eaten", "eating"], answer: "ate", explanation: "'Ate' is the irregular past tense of 'eat'." },
    { id: "eng_y3_L7_139", level: 7, category: "spelling", question: "Which is the correct spelling for something you use to tell time?", options: ["watch", "wotch", "watche", "watsh"], answer: "watch", explanation: "Watch is the standard spelling." },
    { id: "eng_y3_L7_140", level: 7, category: "punctuation", question: "Which sentence is correct?", options: ["Is it time to go.", "is it time to go?", "Is it time to go?", "Is it Time to go?"], answer: "Is it time to go?", explanation: "Starts with a capital and ends with a question mark." },
    { id: "eng_y3_L8_141", level: 8, category: "spelling", question: "Which word is spelled correctly: 'The sudden noise gave me a ____.'", options: ["frite", "fright", "fryte", "frighte"], answer: "fright", explanation: "Fright follows the 'ight' spelling pattern like 'night' and 'light'." },
    { id: "eng_y3_L8_142", level: 8, category: "grammar", question: "Choose the correct word: 'We helped ____ with the project.'", options: ["each other", "ourselves", "us", "together"], answer: "each other", explanation: "Use 'each other' when two or more people do the same thing to one another." },
    { id: "eng_y3_L8_143", level: 8, category: "punctuation", question: "Which sentence uses the apostrophe correctly for a plural possessive?", options: ["The boys' bags are in the hall.", "The boy's bags are in the hall.", "The boys bags' are in the hall.", "The boys bags are in the hall."], answer: "The boys' bags are in the hall.", explanation: "For plural nouns ending in 's', put the apostrophe after the 's' to show possession." },
    { id: "eng_y3_L8_144", level: 8, category: "spelling", question: "Identify the correctly spelled word: 'He is the ____ in the race.'", options: ["winner", "winer", "winnar", "winere"], answer: "winner", explanation: "Double the 'n' in 'win' before adding the 'er' suffix." },
    { id: "eng_y3_L8_145", level: 8, category: "punctuation", question: "Where should the comma go: 'After the game ____ we all went for ice cream.'", options: ["After game", "After we", "After went", "No comma needed"], answer: "After game", explanation: "A comma is used after an introductory phrase to separate it from the main part of the sentence." },
    { id: "eng_y3_L8_146", level: 8, category: "grammar", question: "Select the correct word: 'I won't go ____ you come with me.'", options: ["unless", "although", "because", "so"], answer: "unless", explanation: "'Unless' means 'except if', which fits the logic of the sentence." },
    { id: "eng_y3_L8_147", level: 8, category: "spelling", question: "What is the correct plural of 'half'?", options: ["halfs", "halfes", "halves", "halve"], answer: "halves", explanation: "Change the 'f' to a 'v' and add 'es' for the plural of 'half'." },
    { id: "eng_y3_L8_148", level: 8, category: "grammar", question: "Which word is the verb in this sentence: 'The curious dolphin swam near the boat.'", options: ["curious", "dolphin", "swam", "boat"], answer: "swam", explanation: "A verb is an action word. 'Swam' is the action the dolphin did." },
    { id: "eng_y3_L8_149", level: 8, category: "punctuation", question: "Choose the best punctuation: 'I am so excited _'", options: [".", "?", "!", ","], answer: "!", explanation: "Use an exclamation mark to show strong feelings like excitement." },
    { id: "eng_y3_L8_150", level: 8, category: "spelling", question: "Correct the spelling: 'She is very ____ with her work.'", options: ["busie", "bizzy", "busy", "bussey"], answer: "busy", explanation: "Busy is the correct spelling." },
    { id: "eng_y3_L8_151", level: 8, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["\"Is it lunch time yet?\" asked Ben.", "Is it lunch time yet? \"asked Ben.\"", "\"Is it lunch time yet? asked Ben.\"", "\"Is it lunch time yet\", asked Ben."], answer: "\"Is it lunch time yet?\" asked Ben.", explanation: "The question mark belongs inside the quotation marks." },
    { id: "eng_y3_L8_152", level: 8, category: "grammar", question: "Choose the correct word: 'The flowers ____ beautifully in the spring.'", options: ["grow", "grows", "growed", "growing"], answer: "grow", explanation: "With plural subjects like 'flowers', use the base form of the verb 'grow'." },
    { id: "eng_y3_L8_153", level: 8, category: "spelling", question: "Identify the correct spelling: 'The ____ was very helpful.'", options: ["neighbor", "neighbour", "naighbor", "neighbur"], answer: "neighbour", explanation: "In Australian English, we use the spelling 'neighbour' with a 'u'." },
    { id: "eng_y3_L8_154", level: 8, category: "punctuation", question: "Which sentence needs a comma to be clearer?", options: ["Before we eat we must wash our hands.", "The sun is very hot today.", "I have a red pen.", "He ran fast."], answer: "Before we eat we must wash our hands.", explanation: "A comma should be placed after 'eat' to separate the introductory clause." },
    { id: "eng_y3_L8_155", level: 8, category: "grammar", question: "Which word is an adjective: 'The fluffy cat slept on the rug.'", options: ["fluffy", "cat", "slept", "rug"], answer: "fluffy", explanation: "An adjective describes a noun. 'Fluffy' describes the cat." },
    { id: "eng_y3_L8_156", level: 8, category: "spelling", question: "Find the spelling error: 'The libery is a quiet place.'", options: ["libery", "quiet", "place", "none"], answer: "libery", explanation: "The correct spelling is 'library'." },
    { id: "eng_y3_L8_157", level: 8, category: "punctuation", question: "Which word in this sentence should start with a capital: 'we visited bondi beach last year.'", options: ["bondi", "beach", "we", "All of the above"], answer: "All of the above", explanation: "'We' starts the sentence, and 'Bondi Beach' is a specific proper noun." },
    { id: "eng_y3_L8_158", level: 8, category: "grammar", question: "Select the right word: 'She ____ her book on the table.'", options: ["lay", "laid", "lied", "lain"], answer: "laid", explanation: "'Laid' is the past tense of 'lay' (to put something down)." },
    { id: "eng_y3_L8_159", level: 8, category: "spelling", question: "Identify the correct spelling: 'The ____ was very bright.'", options: ["light", "lite", "lyght", "lighte"], answer: "light", explanation: "Light is spelled with 'ight'." },
    { id: "eng_y3_L8_160", level: 8, category: "punctuation", question: "Which sentence has the correct question mark?", options: ["Can you swim!", "I wonder if you can swim.", "Can you swim?", "You can swim?"], answer: "Can you swim?", explanation: "Direct questions starting with a helping verb like 'Can' need a question mark." },
    { id: "eng_y3_L9_161", level: 9, category: "spelling", question: "Which word is spelled correctly: 'We took a boat to the ____.'", options: ["iland", "island", "aisland", "islund"], answer: "island", explanation: "Island has a silent 's' that is not pronounced." },
    { id: "eng_y3_L9_162", level: 9, category: "grammar", question: "Choose the correct adverb: 'The cat walked ____ across the roof.'", options: ["silent", "silently", "silence", "silenter"], answer: "silently", explanation: "Adverbs often end in 'ly' and describe how an action (walking) is done." },
    { id: "eng_y3_L9_163", level: 9, category: "punctuation", question: "Which sentence shows that the toys belong to many children?", options: ["The childrens' toys were messy.", "The children's toys were messy.", "The childrens toys were messy.", "The children toys' were messy."], answer: "The children's toys were messy.", explanation: "'Children' is already plural, so we add an apostrophe and 's'." },
    { id: "eng_y3_L9_164", level: 9, category: "spelling", question: "Identify the correctly spelled word: 'The flower was very ____.'", options: ["beautyfull", "beautiful", "beautyful", "beautifull"], answer: "beautiful", explanation: "When the word 'full' is used as a suffix, it only has one 'l'." },
    { id: "eng_y3_L9_165", level: 9, category: "punctuation", question: "Where should the comma go: 'Actually ____ I don't think that is right.'", options: ["After Actually", "After don't", "After think", "No comma needed"], answer: "After Actually", explanation: "Use a comma after an introductory word like 'Actually'." },
    { id: "eng_y3_L9_166", level: 9, category: "grammar", question: "Select the correct word: 'Between you and ____, I am a bit nervous.'", options: ["I", "me", "my", "mine"], answer: "me", explanation: "After a preposition like 'between', use the object pronoun 'me'." },
    { id: "eng_y3_L9_167", level: 9, category: "spelling", question: "What is the correct spelling: 'The newspaper has a gossip ____.'", options: ["colum", "collum", "column", "colome"], answer: "column", explanation: "Column has a silent 'n' at the end." },
    { id: "eng_y3_L9_168", level: 9, category: "grammar", question: "Which word is the adverb in this sentence: 'He ran very quickly to the shop.'", options: ["ran", "very", "quickly", "shop"], answer: "quickly", explanation: "'Quickly' describes how he ran." },
    { id: "eng_y3_L9_169", level: 9, category: "punctuation", question: "Choose the best punctuation: 'Stop right there _'", options: [".", "?", "!", ","], answer: "!", explanation: "An exclamation mark is used for strong commands or warnings." },
    { id: "eng_y3_L9_170", level: 9, category: "spelling", question: "Correct the spelling: 'The ____ was very helpful.'", options: ["doctor", "doctur", "docter", "doctre"], answer: "doctor", explanation: "Doctor is spelled with 'or' at the end." },
    { id: "eng_y3_L9_171", level: 9, category: "punctuation", question: "Which sentence uses quotation marks correctly for a split sentence?", options: ["\"I think,\" said Leo, \"that we are lost.\"", "\"I think\" said Leo \"that we are lost.\"", "I think, said Leo, that we are lost.", "\"I think,\" Said Leo, \"that we are lost.\""], answer: "\"I think,\" said Leo, \"that we are lost.\"", explanation: "Commas separate the spoken parts from the speaker tag." },
    { id: "eng_y3_L9_172", level: 9, category: "grammar", question: "Choose the correct word: 'Neither of my parents ____ at home.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "When using 'neither', the verb should be singular." },
    { id: "eng_y3_L9_173", level: 9, category: "spelling", question: "Identify the correct spelling: 'The ____ was quite loud.'", options: ["echoe", "echo", "ekko", "echoo"], answer: "echo", explanation: "Echo is the standard spelling." },
    { id: "eng_y3_L9_174", level: 9, category: "punctuation", question: "Which sentence needs an apostrophe?", options: ["The cats bowl is empty.", "The cats are sleeping.", "I saw two cats.", "Cats like fish."], answer: "The cats bowl is empty.", explanation: "If the bowl belongs to the cat, it needs an apostrophe (cat's)." },
    { id: "eng_y3_L9_175", level: 9, category: "grammar", question: "Which word is a proper noun: 'The little girl visited Canberra.'", options: ["little", "girl", "visited", "Canberra"], answer: "Canberra", explanation: "Names of specific places (Canberra) are proper nouns." },
    { id: "eng_y3_L9_176", level: 9, category: "spelling", question: "Find the spelling error: 'I am so happy that you cam.'", options: ["happy", "that", "cam", "none"], answer: "cam", explanation: "The past tense of come is 'came'." },
    { id: "eng_y3_L9_177", level: 9, category: "punctuation", question: "Which name should start with a capital: 'we saw doctor smith yesterday.'", options: ["doctor", "smith", "doctor and smith", "yesterday"], answer: "doctor and smith", explanation: "Titles (Doctor) when used with a name, and the name itself (Smith), both need capitals." },
    { id: "eng_y3_L9_178", level: 9, category: "grammar", question: "Select the right word: 'This cake is ____ than the other one.'", options: ["gooder", "better", "best", "more good"], answer: "better", explanation: "'Better' is the irregular comparative form of 'good'." },
    { id: "eng_y3_L9_179", level: 9, category: "spelling", question: "Identify the correct spelling: 'The ____ was very brave.'", options: ["soljer", "soldier", "soldyer", "soldure"], answer: "soldier", explanation: "Soldier is spelled with a 'd' in the middle." },
    { id: "eng_y3_L9_180", level: 9, category: "punctuation", question: "Which sentence is correct?", options: ["Why are you late.", "why are you late?", "Why are you late?", "Why are You late?"], answer: "Why are you late?", explanation: "Sentences must start with a capital and questions end with a question mark." },
    { id: "eng_y3_L10_181", level: 10, category: "spelling", question: "Which word is spelled correctly: 'I ____ a new book at the shop.'", options: ["thought", "thort", "though", "bought"], answer: "bought", explanation: "Bought is the past tense of 'buy'. Thought is the past tense of 'think'." },
    { id: "eng_y3_L10_182", level: 10, category: "grammar", question: "Choose the correct collective noun: 'A ____ of birds flew over the lake.'", options: ["pack", "flock", "herd", "swarm"], answer: "flock", explanation: "We use 'flock' to describe a group of birds or sheep." },
    { id: "eng_y3_L10_183", level: 10, category: "punctuation", question: "Which sentence uses the apostrophe correctly for 'they are'?", options: ["They're going to the park.", "The'yre going to the park.", "Theyre going to the park.", "They are' going to the park."], answer: "They're going to the park.", explanation: "The apostrophe in 'they're' replaces the letter 'a' in 'are'." },
    { id: "eng_y3_L10_184", level: 10, category: "spelling", question: "Identify the correctly spelled word: 'The soup was hot ____.'", options: ["enuff", "enoughe", "enough", "anough"], answer: "enough", explanation: "Enough ends with 'ough' which makes an 'f' sound in this word." },
    { id: "eng_y3_L10_185", level: 10, category: "punctuation", question: "Where should the comma go: 'If you are tired ____ you should rest.'", options: ["After tired", "After should", "After you", "No comma needed"], answer: "After tired", explanation: "A comma is needed after an 'if' clause that starts a sentence." },
    { id: "eng_y3_L10_166", level: 10, category: "grammar", question: "Select the correct word: 'The dog wagged ____ tail happily.'", options: ["it's", "its", "its'", "it"], answer: "its", explanation: "'Its' is the possessive form. 'It's' means 'it is'." },
    { id: "eng_y3_L10_187", level: 10, category: "spelling", question: "What is the correct spelling for a person who lives next door?", options: ["neighbor", "neighbour", "naighbor", "neighbur"], answer: "neighbour", explanation: "In Australian English, we include the 'u' in 'neighbour'." },
    { id: "eng_y3_L10_188", level: 10, category: "grammar", question: "Which word is the verb: 'The golden sun shone brightly.'", options: ["golden", "sun", "shone", "brightly"], answer: "shone", explanation: "Shone is the past tense of 'shine' and is the action in the sentence." },
    { id: "eng_y3_L10_189", level: 10, category: "punctuation", question: "Choose the correct ending: 'Look out for that car _'", options: [".", "?", "!", ","], answer: "!", explanation: "Use an exclamation mark for a warning or an urgent command." },
    { id: "eng_y3_L10_190", level: 10, category: "spelling", question: "Correct the spelling: 'He is a very ____ man.'", options: ["gentle", "gentel", "gentil", "gentle"], answer: "gentle", explanation: "Gentle is spelled with 'le' at the end." },
    { id: "eng_y3_L10_191", level: 10, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["\"Stop!\" the teacher shouted.", "\"Stop\"! the teacher shouted.", "Stop! \"the teacher shouted.\"", "\"Stop! the teacher shouted.\""], answer: "\"Stop!\" the teacher shouted.", explanation: "The exclamation mark goes inside the quotation marks for the spoken word." },
    { id: "eng_y3_L10_192", level: 10, category: "grammar", question: "Choose the best word: 'She was reading ____ her brother was sleeping.'", options: ["during", "while", "because", "so"], answer: "while", explanation: "'While' is used to show two actions happening at the same time." },
    { id: "eng_y3_L10_193", level: 10, category: "spelling", question: "Identify the correct spelling: 'The ____ of the team was happy.'", options: ["captin", "captain", "capten", "captainne"], answer: "captain", explanation: "Captain is spelled with 'ai' in the second syllable." },
    { id: "eng_y3_L10_194", level: 10, category: "punctuation", question: "Which sentence shows belonging for many students?", options: ["The student's books were neat.", "The students' books were neat.", "The students books were neat.", "The students books' were neat."], answer: "The students' books were neat.", explanation: "For plural nouns ending in 's', the apostrophe goes after the 's'." },
    { id: "eng_y3_L10_195", level: 10, category: "grammar", question: "Which word is an adjective: 'The huge elephant sprayed water.'", options: ["huge", "elephant", "sprayed", "water"], answer: "huge", explanation: "'Huge' describes the size of the elephant." },
    { id: "eng_y3_L10_196", level: 10, category: "spelling", question: "Find the spelling error: 'The sience lesson was fun.'", options: ["sience", "lesson", "fun", "none"], answer: "sience", explanation: "The correct spelling is 'science'." },
    { id: "eng_y3_L10_197", level: 10, category: "punctuation", question: "Which name should start with a capital letter: 'i saw aunt mary today.'", options: ["aunt", "mary", "aunt and mary", "today"], answer: "aunt and mary", explanation: "When 'Aunt' is used as part of a name, it must be capitalised." },
    { id: "eng_y3_L10_198", level: 10, category: "grammar", question: "Select the right word: 'I ____ my homework before dinner.'", options: ["did", "done", "doed", "does"], answer: "did", explanation: "'Did' is the past tense of 'do'." },
    { id: "eng_y3_L10_199", level: 10, category: "spelling", question: "Identify the correct spelling: 'The ____ was very heavy.'", options: ["waight", "weight", "wait", "wight"], answer: "weight", explanation: "Weight (how heavy something is) is spelled with 'ei'." },
    { id: "eng_y3_L10_200", level: 10, category: "punctuation", question: "Which is correct?", options: ["Can we go now?", "Can we go now.", "can we go now?", "Can we Go now?"], answer: "Can we go now?", explanation: "A question starts with a capital and ends with a question mark." },
    { id: "eng_y3_L11_201", level: 11, category: "spelling", question: "Which word is spelled correctly: 'The boy hurt his ____.'", options: ["nee", "knee", "kneo", "kne"], answer: "knee", explanation: "Knee has a silent 'k' at the beginning." },
    { id: "eng_y3_L11_202", level: 11, category: "grammar", question: "Choose the correct word: 'Neither the cat nor the dogs ____ hungry.'", options: ["is", "are", "am", "be"], answer: "are", explanation: "When using 'neither/nor', the verb agrees with the noun closest to it ('dogs' is plural)." },
    { id: "eng_y3_L11_203", level: 11, category: "punctuation", question: "Which sentence uses the apostrophe correctly for 'will not'?", options: ["I wo'nt go to the party.", "I wont' go to the party.", "I don't go to the party.", "I won't go to the party."], answer: "I won't go to the party.", explanation: "'Won't' is the contraction for 'will not'. The apostrophe replaces the 'o' in 'not'." },
    { id: "eng_y3_L11_204", level: 11, category: "spelling", question: "Identify the correctly spelled word: 'The ____ was very scary.'", options: ["gost", "ghost", "ghoste", "gosht"], answer: "ghost", explanation: "Ghost has a silent 'h' after the 'g'." },
    { id: "eng_y3_L11_205", level: 11, category: "punctuation", question: "Where should the comma go: 'To tell you the truth ____ I am very tired.'", options: ["After truth", "After you", "After tell", "No comma needed"], answer: "After truth", explanation: "Use a comma after an introductory phrase to show a pause." },
    { id: "eng_y3_L11_206", level: 11, category: "grammar", question: "Select the correct word: 'The box of chocolates ____ on the table.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "The subject is 'box' (singular), not 'chocolates', so we use 'is'." },
    { id: "eng_y3_L11_207", level: 11, category: "spelling", question: "What is the correct spelling for a small bird?", options: ["sparow", "sparrow", "sparroe", "sparrowe"], answer: "sparrow", explanation: "Sparrow is spelled with double 'r'." },
    { id: "eng_y3_L11_208", level: 11, category: "grammar", question: "Which word is the preposition: 'The cat jumped over the fence.'", options: ["cat", "jumped", "over", "fence"], answer: "over", explanation: "'Over' is a preposition showing the position or direction of the jump." },
    { id: "eng_y3_L11_209", level: 11, category: "punctuation", question: "Choose the correct ending: 'How amazing that is _'", options: [".", "?", "!", ","], answer: "!", explanation: "Exclamation marks are used for excitement or wonder." },
    { id: "eng_y3_L11_210", level: 11, category: "spelling", question: "Correct the spelling: 'She is a very ____ person.'", options: ["gentel", "gentle", "gentil", "gentell"], answer: "gentle", explanation: "Gentle is the standard spelling, meaning kind and calm." },
    { id: "eng_y3_L11_211", level: 11, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["\"Run!\" he cried, \"the rain is starting.\"", "\"Run!\" he cried \"the rain is starting.\"", "Run! he cried, \"the rain is starting.\"", "\"Run! he cried, the rain is starting.\""], answer: "\"Run!\" he cried, \"the rain is starting.\"", explanation: "A comma and quotation marks separate the spoken words from the speaker tag." },
    { id: "eng_y3_L11_212", level: 11, category: "grammar", question: "Choose the best word: 'She ____ to the music while she cleaned.'", options: ["listen", "listens", "listened", "listening"], answer: "listened", explanation: "Since 'cleaned' is in the past, 'listened' should also be in the past tense." },
    { id: "eng_y3_L11_213", level: 11, category: "spelling", question: "Identify the correct spelling: 'The ____ is a very smart animal.'", options: ["dolfin", "dolphin", "dolfyn", "dolphyn"], answer: "dolphin", explanation: "Dolphin is spelled with 'ph' making the 'f' sound." },
    { id: "eng_y3_L11_214", level: 11, category: "punctuation", question: "Which sentence shows belonging for James?", options: ["James book is on the table.", "James's book is on the table.", "Jameses book is on the table.", "James' book is on the table."], answer: "James's book is on the table.", explanation: "For a singular name ending in 's', you can add an apostrophe and another 's'." },
    { id: "eng_y3_L11_215", level: 11, category: "grammar", question: "Which word is an adverb: 'The dog barked loudly at the mailman.'", options: ["dog", "barked", "loudly", "mailman"], answer: "loudly", explanation: "'Loudly' describes how the dog barked." },
    { id: "eng_y3_L11_216", level: 11, category: "spelling", question: "Find the spelling error: 'He has a sore thum.'", options: ["sore", "thum", "has", "none"], answer: "thum", explanation: "The correct spelling is 'thumb' with a silent 'b' at the end." },
    { id: "eng_y3_L11_217", level: 11, category: "punctuation", question: "Which name should start with a capital letter: 'i live in western australia.'", options: ["western", "australia", "western and australia", "live"], answer: "western and australia", explanation: "Specific names of regions like 'Western Australia' need to be capitalised." },
    { id: "eng_y3_L11_218", level: 11, category: "grammar", question: "Select the right word: 'I ____ my lunch before going out.'", options: ["ate", "eated", "eat", "eats"], answer: "ate", explanation: "'Ate' is the irregular past tense of 'eat'." },
    { id: "eng_y3_L11_219", level: 11, category: "spelling", question: "Identify the correct spelling: 'The ____ was very shiny.'", options: ["dimond", "diamond", "dymond", "diamonde"], answer: "diamond", explanation: "Diamond is spelled with 'ia' in the middle." },
    { id: "eng_y3_L11_220", level: 11, category: "punctuation", question: "Which is correct?", options: ["Where are we going.", "where are we going?", "Where are we going?", "Where are We going?"], answer: "Where are we going?", explanation: "Direct questions start with a capital and end with a question mark." },
    { id: "eng_y3_L12_221", level: 12, category: "spelling", question: "Which word is spelled correctly: 'The whale was ____.'", options: ["enormus", "enormous", "enormose", "enormis"], answer: "enormous", explanation: "Many adjectives describing a quality end in the suffix '-ous'." },
    { id: "eng_y3_L12_222", level: 12, category: "grammar", question: "Choose the correct word: 'You like apples, ____ you?'", options: ["do", "don't", "are", "aren't"], answer: "don't", explanation: "In a question tag, if the statement is positive, the tag is usually negative." },
    { id: "eng_y3_L12_223", level: 12, category: "punctuation", question: "Which sentence is correct?", options: ["That blue bike is ours.", "That blue bike is our's.", "That blue bike is ours'.", "That blue bike is our s."], answer: "That blue bike is ours.", explanation: "Possessive pronouns like 'ours', 'yours', and 'theirs' do not need an apostrophe." },
    { id: "eng_y3_L12_224", level: 12, category: "spelling", question: "Identify the correctly spelled word: 'The magical ____ lived in the forest.'", options: ["creachure", "creature", "creeter", "creaturee"], answer: "creature", explanation: "Creature uses the '-ture' suffix, which often sounds like 'ch-er'." },
    { id: "eng_y3_L12_225", level: 12, category: "punctuation", question: "Where should the comma go: 'Although it was cold ____ we went for a swim.'", options: ["After although", "After cold", "After went", "No comma needed"], answer: "After cold", explanation: "Use a comma to separate an introductory clause (starting with Although) from the main sentence." },
    { id: "eng_y3_L12_226", level: 12, category: "grammar", question: "Select the correct word: 'The team ____ celebrating their victory.'", options: ["is", "are", "am", "be"], answer: "is", explanation: "A collective noun like 'team' is usually treated as a single unit with a singular verb." },
    { id: "eng_y3_L12_227", level: 12, category: "spelling", question: "What is the correct spelling for a tool used to measure temperature?", options: ["thermometer", "thermomiter", "thermometre", "thermomoter"], answer: "thermometer", explanation: "Measuring devices often use the suffix '-meter'." },
    { id: "eng_y3_L12_228", level: 12, category: "grammar", question: "Which word is an adverb: 'The dancer moved gracefully.'", options: ["dancer", "moved", "gracefully", "The"], answer: "gracefully", explanation: "'Gracefully' is an adverb because it describes how the dancer moved." },
    { id: "eng_y3_L12_229", level: 12, category: "punctuation", question: "Choose the best punctuation for the end: 'What a wonderful surprise _'", options: [".", "?", "!", ","], answer: "!", explanation: "Use an exclamation mark for sentences expressing strong wonder or excitement." },
    { id: "eng_y3_L12_230", level: 12, category: "spelling", question: "Correct the spelling: 'He is a very ____ student.'", options: ["serious", "serius", "seriose", "serous"], answer: "serious", explanation: "Serious is spelled with the '-ious' suffix." },
    { id: "eng_y3_L12_231", level: 12, category: "punctuation", question: "Which sentence uses quotation marks correctly for a thought?", options: ["\"I can do this,\" thought Sarah.", "I can do this, \"thought Sarah.\"", "\"I can do this\" thought Sarah.", "I can do this thought Sarah."], answer: "\"I can do this,\" thought Sarah.", explanation: "Direct thoughts are enclosed in quotation marks, just like spoken words." },
    { id: "eng_y3_L12_232", level: 12, category: "grammar", question: "Choose the correct word: 'The children ____ playing in the sand yesterday.'", options: ["was", "were", "is", "are"], answer: "were", explanation: "'Children' is plural, so we use 'were' for the past tense." },
    { id: "eng_y3_L12_233", level: 12, category: "spelling", question: "Identify the correct spelling: 'The ____ was full of books.'", options: ["shelve", "shelf", "shelfe", "shelff"], answer: "shelf", explanation: "Shelf is the singular form; 'shelves' is the plural." },
    { id: "eng_y3_L12_234", level: 12, category: "punctuation", question: "Which word needs a capital letter: 'we are visiting the sydney opera house.'", options: ["we", "sydney", "opera house", "All of the above"], answer: "All of the above", explanation: "Capitalize the first word and all parts of a proper noun (Sydney Opera House)." },
    { id: "eng_y3_L12_235", level: 12, category: "grammar", question: "Which word fits best: 'I have ____ apples than you.'", options: ["less", "fewer", "few", "lesser"], answer: "fewer", explanation: "Use 'fewer' for things you can count (like apples) and 'less' for things you cannot." },
    { id: "eng_y3_L12_236", level: 12, category: "spelling", question: "Identify the correct spelling: 'The ____ is very quiet.'", options: ["librery", "library", "libery", "librarey"], answer: "library", explanation: "Library is spelled with two 'r's." },
    { id: "eng_y3_L12_237", level: 12, category: "punctuation", question: "Which sentence is correctly punctuated?", options: ["It's a long way to Perth.", "Its a long way to Perth.", "It's a long way to perth.", "Its' a long way to Perth."], answer: "It's a long way to Perth.", explanation: "Use 'It's' for 'It is' and capitalize the city name 'Perth'." },
    { id: "eng_y3_L12_238", level: 12, category: "grammar", question: "Select the right word: 'She has ____ many books to carry.'", options: ["to", "too", "two", "tow"], answer: "too", explanation: "'Too' means an excessive amount." },
    { id: "eng_y3_L12_239", level: 12, category: "spelling", question: "Identify the correct spelling: 'The ____ of the car was broken.'", options: ["engin", "engine", "engyne", "engen"], answer: "engine", explanation: "Engine is the standard spelling." },
    { id: "eng_y3_L12_240", level: 12, category: "punctuation", question: "Which is correct?", options: ["Whose shoes are these?", "Who's shoes are these?", "Whose's shoes are these?", "Whose shoes are these."], answer: "Whose shoes are these?", explanation: "'Whose' shows possession. 'Who's' means 'who is'." },
    { id: "eng_y3_L13_241", level: 13, category: "spelling", question: "Which word is spelled correctly: 'The bird flew ____ the open window.'", options: ["threw", "through", "thru", "throughe"], answer: "through", explanation: "'Through' means moving from one side to the other. 'Threw' is the past tense of throw." },
    { id: "eng_y3_L13_242", level: 13, category: "grammar", question: "Choose the correct word: 'This weather is even ____ than yesterday.'", options: ["badder", "worse", "worst", "more bad"], answer: "worse", explanation: "'Worse' is the irregular comparative form of 'bad'." },
    { id: "eng_y3_L13_243", level: 13, category: "punctuation", question: "Which sentence uses the apostrophe correctly for 'cannot'?", options: ["I can'not find my keys.", "I ca'nnot find my keys.", "I can't find my keys.", "I cant' find my keys."], answer: "I can't find my keys.", explanation: "'Can't' is the contraction for 'cannot'. The apostrophe replaces the 'no'." },
    { id: "eng_y3_L13_244", level: 13, category: "spelling", question: "Identify the correctly spelled word: 'He saved all his ____ in a jar.'", options: ["pennys", "pennies", "penies", "pennyes"], answer: "pennies", explanation: "For words ending in consonant + 'y', change 'y' to 'i' and add 'es' for plural." },
    { id: "eng_y3_L13_245", level: 13, category: "punctuation", question: "Where should the comma go: 'If you are finished ____ you may go outside.'", options: ["After finished", "After you", "After may", "No comma needed"], answer: "After finished", explanation: "Use a comma after an introductory 'if' clause." },
    { id: "eng_y3_L13_246", level: 13, category: "grammar", question: "Select the correct word: 'Is this book ____ or mine?'", options: ["your", "yours", "your's", "yours'"], answer: "yours", explanation: "'Yours' is a possessive pronoun and does not need an apostrophe." },
    { id: "eng_y3_L13_247", level: 13, category: "spelling", question: "What is the correct spelling: 'Eating fruit makes you ____.'", options: ["healthyier", "healthier", "healthyer", "healthierr"], answer: "healthier", explanation: "Change the 'y' to 'i' before adding '-er' to 'healthy'." },
    { id: "eng_y3_L13_248", level: 13, category: "grammar", question: "Which word is the adjective: 'The energetic puppy ran in circles.'", options: ["energetic", "puppy", "ran", "circles"], answer: "energetic", explanation: "'Energetic' is an adjective because it describes the puppy." },
    { id: "eng_y3_L13_249", level: 13, category: "punctuation", question: "Choose the best punctuation for the end: 'That is the best news ever _'", options: [".", "?", "!", ","], answer: "!", explanation: "An exclamation mark shows strong positive emotion or excitement." },
    { id: "eng_y3_L13_250", level: 13, category: "spelling", question: "Correct the spelling: 'The ____ was very bright.'", options: ["lighting", "lightning", "lightening", "lightnin"], answer: "lightning", explanation: "'Lightning' refers to the flash of light in the sky during a storm." },
    { id: "eng_y3_L13_251", level: 13, category: "punctuation", question: "Which sentence is correctly punctuated?", options: ["\"I'm coming!\" called Tim.", "\"I'm coming!\" Called Tim.", "I'm coming! \"called Tim.\"", "\"I'm coming\", called Tim."], answer: "\"I'm coming!\" called Tim.", explanation: "The tag 'called Tim' should not start with a capital letter if it follows the spoken words." },
    { id: "eng_y3_L13_252", level: 13, category: "grammar", question: "Choose the best word: 'Neither of the girls ____ at the party.'", options: ["was", "were", "are", "be"], answer: "was", explanation: "'Neither' is singular and takes a singular verb ('was')." },
    { id: "eng_y3_L13_253", level: 13, category: "spelling", question: "Identify the correct spelling: 'The ____ was quite difficult.'", options: ["question", "queschon", "queshun", "questionne"], answer: "question", explanation: "Question is the standard spelling, ending in '-tion'." },
    { id: "eng_y3_L13_254", level: 13, category: "punctuation", question: "Which sentence shows belonging for many dogs?", options: ["The dogs' collars were red.", "The dog's collars were red.", "The dogs collars were red.", "The dogs collars' were red."], answer: "The dogs' collars were red.", explanation: "For plural nouns ending in 's', place the apostrophe after the 's'." },
    { id: "eng_y3_L13_255", level: 13, category: "grammar", question: "Which word is a conjunction: 'I like milk but I don't like juice.'", options: ["like", "but", "milk", "juice"], answer: "but", explanation: "'But' is a conjunction used to connect two contrasting ideas." },
    { id: "eng_y3_L13_256", level: 13, category: "spelling", question: "Find the spelling error: 'I am going to the libery today.'", options: ["going", "libery", "today", "none"], answer: "libery", explanation: "The correct spelling is 'library'." },
    { id: "eng_y3_L13_257", level: 13, category: "punctuation", question: "Which word needs a capital letter: 'we are going to perth in july.'", options: ["we", "perth", "july", "All of the above"], answer: "All of the above", explanation: "Capitalise the first word, city names, and months of the year." },
    { id: "eng_y3_L13_258", level: 13, category: "grammar", question: "Select the right word: 'They ____ for two hours yesterday.'", options: ["swim", "swam", "swum", "swimming"], answer: "swam", explanation: "'Swam' is the past tense of 'swim'." },
    { id: "eng_y3_L13_259", level: 13, category: "spelling", question: "Identify the correct spelling: 'The ____ was very helpful.'", options: ["assistent", "assistant", "assistent", "asistant"], answer: "assistant", explanation: "Assistant ends with '-ant'." },
    { id: "eng_y3_L13_260", level: 13, category: "punctuation", question: "Which is correct?", options: ["Can we play now?", "Can we play now.", "can we play now?", "Can we Play now?"], answer: "Can we play now?", explanation: "Questions must start with a capital and end with a question mark." },
    { id: "eng_y3_L14_261", level: 14, category: "spelling", question: "Which word is spelled correctly: 'We bought new ____ for the lounge.'", options: ["fernitur", "furniture", "furnituer", "furnichure"], answer: "furniture", explanation: "Furniture ends with the '-ture' suffix." },
    { id: "eng_y3_L14_262", level: 14, category: "grammar", question: "Choose the correct word: 'Everyone ____ finished their lunch.'", options: ["has", "have", "having", "is"], answer: "has", explanation: "Indefinite pronouns like 'everyone' and 'someone' are singular and take a singular verb." },
    { id: "eng_y3_L14_263", level: 14, category: "punctuation", question: "Which sentence shows that the cheese belongs to many mice?", options: ["The mice's cheese was gone.", "The mices' cheese was gone.", "The mice cheese's was gone.", "The mouse's cheese was gone."], answer: "The mice's cheese was gone.", explanation: "'Mice' is an irregular plural, so we add an apostrophe and 's' to show possession." },
    { id: "eng_y3_L14_264", level: 14, category: "spelling", question: "Identify the correctly spelled word: 'The dog barked ____ at the cat.'", options: ["gentley", "gently", "gentelly", "gentely"], answer: "gently", explanation: "For words ending in '-le', drop the 'e' before adding '-ly' to make an adverb." },
    { id: "eng_y3_L14_265", level: 14, category: "punctuation", question: "Where should the comma go: 'Although it was late ____ he kept working.'", options: ["After although", "After late", "After kept", "No comma needed"], answer: "After late", explanation: "Use a comma to separate an introductory clause (starting with 'Although') from the rest of the sentence." },
    { id: "eng_y3_L14_266", level: 14, category: "grammar", question: "Select the correct word: 'We will be there in ____ hour.'", options: ["a", "an", "the", "some"], answer: "an", explanation: "Use 'an' before words starting with a vowel sound. Since the 'h' in 'hour' is silent, it starts with a vowel sound." },
    { id: "eng_y3_L14_267", level: 14, category: "spelling", question: "What is the correct spelling: 'The ____ was very clear.'", options: ["pickture", "picture", "pictur", "pikture"], answer: "picture", explanation: "Picture is the standard spelling, ending in '-ture'." },
    { id: "eng_y3_L14_268", level: 14, category: "grammar", question: "Which word is the adverb: 'The teacher spoke kindly to the class.'", options: ["teacher", "spoke", "kindly", "class"], answer: "kindly", explanation: "'Kindly' is an adverb because it describes how the teacher spoke." },
    { id: "eng_y3_L14_269", level: 14, category: "punctuation", question: "Choose the best punctuation for the end: 'Watch out for the snake _'", options: [".", "?", "!", ","], answer: "!", explanation: "Use an exclamation mark for urgent warnings." },
    { id: "eng_y3_L14_270", level: 14, category: "spelling", question: "Correct the spelling: 'The ____ is very old.'", options: ["bilding", "building", "buildinge", "buildin"], answer: "building", explanation: "Building is spelled with a 'u' after the 'b'." },
    { id: "eng_y3_L14_271", level: 14, category: "punctuation", question: "Which sentence uses quotation marks correctly?", options: ["\"I'm ready,\" said Jack, \"to go home.\"", "\"I'm ready\" said Jack \"to go home.\"", "I'm ready, said Jack, \"to go home.\"", "\"I'm ready,\" Said Jack, \"to go home.\""], answer: "\"I'm ready,\" said Jack, \"to go home.\"", explanation: "Commas are used to separate the spoken words from the tag 'said Jack'." },
    { id: "eng_y3_L14_272", level: 14, category: "grammar", question: "Choose the best word: 'Neither of the boys ____ the answer.'", options: ["know", "knows", "knowing", "known"], answer: "knows", explanation: "'Neither' is a singular subject, so it takes the singular verb 'knows'." },
    { id: "eng_y3_L14_273", level: 14, category: "spelling", question: "Identify the correct spelling: 'The ____ was quite long.'", options: ["journey", "jurney", "journee", "journeye"], answer: "journey", explanation: "Journey is spelled with 'ou' and ends in 'ey'." },
    { id: "eng_y3_L14_274", level: 14, category: "punctuation", question: "Which sentence shows belonging for the men?", options: ["The mens' hats were black.", "The men's hats were black.", "The mens hats were black.", "The men hats' were black."], answer: "The men's hats were black.", explanation: "'Men' is an irregular plural, so we add an apostrophe and 's'." },
    { id: "eng_y3_L14_275", level: 14, category: "grammar", question: "Which word is a proper noun: 'We are going to Melbourne next week.'", options: ["going", "Melbourne", "next", "week"], answer: "Melbourne", explanation: "The name of a specific city (Melbourne) is a proper noun and needs a capital letter." },
    { id: "eng_y3_L14_276", level: 14, category: "spelling", question: "Find the spelling error: 'The sience lab is closed.'", options: ["sience", "lab", "closed", "none"], answer: "sience", explanation: "The correct spelling is 'science'." },
    { id: "eng_y3_L14_277", level: 14, category: "punctuation", question: "Which word needs a capital letter: 'i saw uncle tom yesterday.'", options: ["uncle", "tom", "uncle and tom", "yesterday"], answer: "uncle and tom", explanation: "When 'Uncle' is used as part of a name, both words need to be capitalised." },
    { id: "eng_y3_L14_278", level: 14, category: "grammar", question: "Select the right word: 'This is the ____ movie I have ever seen.'", options: ["goodest", "best", "better", "more good"], answer: "best", explanation: "'Best' is the irregular superlative form of 'good'." },
    { id: "eng_y3_L14_279", level: 14, category: "spelling", question: "Identify the correct spelling: 'The ____ was very bright.'", options: ["daimond", "diamond", "dymond", "diamonde"], answer: "diamond", explanation: "Diamond is spelled with 'ia' in the middle." },
    { id: "eng_y3_L14_280", level: 14, category: "punctuation", question: "Which is correct?", options: ["Where are we going?", "Where are we going.", "where are we going?", "Where are We going?"], answer: "Where are we going?", explanation: "A question starts with a capital letter and ends with a question mark." },
    { id: "eng_y3_L15_281", level: 15, category: "spelling", question: "Which word is spelled correctly: 'The dust made him ____.'", options: ["coff", "cough", "coughe", "cogh"], answer: "cough", explanation: "'Cough' uses the 'ough' spelling to make an 'off' sound." },
    { id: "eng_y3_L15_282", level: 15, category: "grammar", question: "Choose the correct word: 'The boy fixed the bike all by ____.'", options: ["hisself", "himself", "him", "he"], answer: "himself", explanation: "'Himself' is the correct reflexive pronoun. 'Hisself' is not a standard English word." },
    { id: "eng_y3_L15_283", level: 15, category: "punctuation", question: "Which sentence uses the hyphen correctly for a number?", options: ["There are twenty-five students in class.", "There are twenty five students in class.", "There are twentyfive students in class.", "There are twenty - five students in class."], answer: "There are twenty-five students in class.", explanation: "Numbers between twenty-one and ninety-nine should be hyphenated." },
    { id: "eng_y3_L15_284", level: 15, category: "spelling", question: "Identify the correctly spelled word: 'She is a very talented ____.'", options: ["musician", "musicianne", "musichun", "musitian"], answer: "musician", explanation: "Words for many occupations ending in a 'shun' sound use '-cian' (like optician, magician)." },
    { id: "eng_y3_L15_285", level: 15, category: "punctuation", question: "Where should the comma go: 'If it rains tomorrow ____ the game will be cancelled.'", options: ["After tomorrow", "After rains", "After game", "No comma needed"], answer: "After tomorrow", explanation: "A comma is used to separate the 'if' clause from the main part of the sentence." },
    { id: "eng_y3_L15_286", level: 15, category: "grammar", question: "Select the correct plural: 'A flock of ____ flew over the house.'", options: ["gooses", "geese", "geeses", "goose"], answer: "geese", explanation: "'Geese' is the irregular plural form of 'goose'." },
    { id: "eng_y3_L15_287", level: 15, category: "spelling", question: "What is the correct spelling: 'The giant was very ____.'", options: ["rugh", "ruff", "rough", "roughe"], answer: "rough", explanation: "'Rough' ends in 'ough', which here sounds like 'uff'." },
    { id: "eng_y3_L15_288", level: 15, category: "grammar", question: "Which word is the verb: 'The shiny rocket blasted into space.'", options: ["shiny", "rocket", "blasted", "space"], answer: "blasted", explanation: "'Blasted' is the action word (verb) in the sentence." },
    { id: "eng_y3_L15_289", level: 15, category: "punctuation", question: "Choose the best punctuation for the end: 'Can you believe how fast he ran _'", options: [".", "?", "!", ","], answer: "!", explanation: "Even though it starts with 'Can', this is an exclamation of surprise, so an exclamation mark fits best." },
    { id: "eng_y3_L15_290", level: 15, category: "spelling", question: "Correct the spelling: 'He has a very busy ____.'", options: ["shedule", "schedule", "skedule", "schedul"], answer: "schedule", explanation: "Schedule is the correct spelling, even though the 'sch' sound is tricky." },
    { id: "eng_y3_L15_291", level: 15, category: "punctuation", question: "Which sentence is correctly punctuated?", options: ["\"Help!\" shouted the boy.", "\"Help\"! shouted the boy.", "Help! \"shouted the boy.\"", "\"Help! shouted the boy.\""], answer: "\"Help!\" shouted the boy.", explanation: "The exclamation mark goes inside the quotation marks." },
    { id: "eng_y3_L15_292", level: 15, category: "grammar", question: "Choose the best word: 'The kittens washed ____ after eating.'", options: ["themselves", "theirselves", "themself", "himself"], answer: "themselves", explanation: "'Themselves' is the correct plural reflexive pronoun." },
    { id: "eng_y3_L15_293", level: 15, category: "spelling", question: "Identify the correct spelling: 'The ____ was very helpful.'", options: ["librarian", "libraian", "librarien", "librairian"], answer: "librarian", explanation: "Librarian is spelled with 'ian' at the end." },
    { id: "eng_y3_L15_294", level: 15, category: "punctuation", question: "Which sentence shows belonging for the women?", options: ["The women's bags were all the same.", "The womens' bags were all the same.", "The womens bags were all the same.", "The women bags' were all the same."], answer: "The women's bags were all the same.", explanation: "'Women' is already plural, so you add an apostrophe and 's'." },
    { id: "eng_y3_L15_295", level: 15, category: "grammar", question: "Which word is an adjective: 'The mysterious box sat on the porch.'", options: ["mysterious", "box", "sat", "porch"], answer: "mysterious", explanation: "'Mysterious' is an adjective because it describes the box." },
    { id: "eng_y3_L15_296", level: 15, category: "spelling", question: "Find the spelling error: 'The sience teacher is nice.'", options: ["sience", "teacher", "nice", "none"], answer: "sience", explanation: "The correct spelling is 'science'." },
    { id: "eng_y3_L15_297", level: 15, category: "punctuation", question: "Which needs a capital letter: 'i would love to visit the blue mountains.'", options: ["i", "blue", "mountains", "All of the above"], answer: "All of the above", explanation: "Capitalise 'I', and both parts of the proper noun 'Blue Mountains'." },
    { id: "eng_y3_L15_298", level: 15, category: "grammar", question: "Select the right word: 'This is the ____ day of my life!'", options: ["happiest", "happyest", "happyer", "happier"], answer: "happiest", explanation: "For words ending in 'y', change 'y' to 'i' and add '-est' for the superlative." },
    { id: "eng_y3_L15_299", level: 15, category: "spelling", question: "Identify the correct spelling: 'The ____ was very loud.'", options: ["thunder", "thunder", "thundar", "thundre"], answer: "thunder", explanation: "Thunder is spelled with 'er' at the end." },
    { id: "eng_y3_L15_300", level: 15, category: "punctuation", question: "Which is correct?", options: ["Is it my turn yet?", "Is it my turn yet.", "is it my turn yet?", "Is it My turn yet?"], answer: "Is it my turn yet?", explanation: "A question starts with a capital letter and ends with a question mark." }
    ];

    const ShopData = {
        outfits: [
            { id: "Pink Dress", zh: "粉樱梦境", en: "Cherry Dream", price: 0, unlock: 1, type: 'normal', color: "#ffb6c1" },
            { id: "Leafy Cape", zh: "森林隐者斗篷", en: "Forest Ranger", price: 30, unlock: 2, type: 'normal', color: "#2e7d32" },
            { id: "Star Suit", zh: "星魂战甲", en: "Astral Plate", price: 60, unlock: 5, type: 'sparkle', color: "#1a237e" },
            { id: "Rainbow Cloak", zh: "银河棱镜神袍", en: "Prism Archmage", price: 80, unlock: 4, type: 'rainbow' },
            { id: "Neon Runner", zh: "赛博霓虹战服", en: "Cyber Neon", price: 100, unlock: 8, type: 'trail', color: "#00e5ff" },
            { id: "Dragon Knight", zh: "赤焰龙骑士", en: "Dragon Knight", price: 150, unlock: 12, type: 'sparkle', color: "#d32f2f" },
            { id: "Abyss Shadow", zh: "幽冥暗影披风", en: "Abyss Shadow", price: 200, unlock: 15, type: 'trail', color: "#212121" }
        ],
        shoes: [
            { id: "Sneakers", zh: "学徒布鞋", en: "Apprentice Shoes", price: 0, unlock: 1, effect: 'foot' },
            { id: "Cloud Sandals", zh: "轻盈云端靴", en: "Cloud Jumpers", price: 20, unlock: 2, effect: 'cloud' },
            { id: "Bubble Bounce", zh: "波纹漫步者", en: "Wave Walkers", price: 45, unlock: 6, effect: 'bubble' },
            { id: "Fire Walkers", zh: "凤凰余烬靴", en: "Phoenix Embers", price: 50, unlock: 4, effect: 'fire' },
            { id: "Star Sliders", zh: "星轨滑板鞋", en: "Star Drifters", price: 70, unlock: 8, effect: 'star' },
            { id: "Rainbow Sneakers", zh: "极光奔跑者", en: "Aurora Chaser", price: 90, unlock: 10, effect: 'rainbow' },
            { id: "Lava Stompers", zh: "熔岩粉碎者", en: "Lava Stompers", price: 130, unlock: 13, effect: 'fire' },
            { id: "Void Steppers", zh: "虚空穿梭者", en: "Void Steppers", price: 180, unlock: 16, effect: 'star' }
        ],
        hair: [
            { id: "Black Bob", zh: "初学者短发", en: "Junior Bob", price: 0, unlock: 1, color: "#111" },
            { id: "Punk Blue", zh: "雷霆重金属", en: "Thunder Blue", price: 15, unlock: 3, color: "#4169e1", fx: 'electric' },
            { id: "Golden Locks", zh: "圣光流金", en: "Golden Radiance", price: 20, unlock: 2, color: "#faf0be", fx: 'sparkle' },
            { id: "Candy Twintails", zh: "缤纷糖果马尾", en: "Candy Twintails", price: 45, unlock: 4, color: "#ffb347", fx: 'candy' },
            { id: "Rainbow Mix", zh: "极光变幻染", en: "Aurora Mix", price: 60, unlock: 6, color: 'rainbow', fx: 'rainbow' },
            { id: "Frozen Spikes", zh: "冰晶之巅", en: "Frozen Spikes", price: 110, unlock: 11, color: "#e1f5fe", fx: 'sparkle' },
            { id: "Flame Crown", zh: "余烬之冠", en: "Ember Crown", price: 160, unlock: 14, color: "#ff5722", fx: 'electric' }
        ],
        pets: [
            { id: "Guinea Pig", zh: "花斑荷兰猪", en: "Guinea Pig", price: 20, unlock: 1, color: "#d4a96a" },
            { id: "Calico Cat", zh: "虎斑小灵猫", en: "Spirit Cat", price: 30, unlock: 1, color: "#e67e22" },
            { id: "Golden Lab", zh: "圣光金毛犬", en: "Light Hound", price: 40, unlock: 2, color: "#f1c40f" },
            { id: "White Fox", zh: "极地幻影狐", en: "Frost Fox", price: 100, unlock: 3, color: "#ecf0f1" },
            { id: "Ruby Dragon", zh: "烈焰红幼龙", en: "Ember Dragon", price: 150, unlock: 5, color: "#c0392b" }
        ],
        supplies: [
            { id: "Pet Biscuit", zh: "超级宠物饼干", en: "Super Biscuit", price: 15, unlock: 1, amount: 5 }
        ]
    };

    // ---------- 初始化与 UI ----------
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const player = { x: 300, y: 300, speed: 4.5, anim: 0, moving: false, idleTime: 0 };
    const wizard = { x: 500, y: 300, r: 50, innerR: 15 };
    let keys = {}, playerTrail = [], petTrails = [];
    let mouseTarget = null; // 鼠标点击目标位置

    function t(k) { return Texts[curLang][k] || k; }

	function clampPlayer() {
		const minX = 25, minY = 25;
		const maxX = canvas.width - 25;
		const maxY = canvas.height - 25;
		player.x = Math.min(Math.max(player.x, minX), maxX);
		player.y = Math.min(Math.max(player.y, minY), maxY);
	}

	function clampWizard() {
		const r = wizard.r;
		const minX = r, minY = r;
		const maxX = canvas.width - r;
		const maxY = canvas.height - r;
		wizard.x = Math.min(Math.max(wizard.x, minX), maxX);
		wizard.y = Math.min(Math.max(wizard.y, minY), maxY);
	}

    function repositionWizard() {
        wizard.x = Math.random() * (canvas.width - 2 * wizard.r) + wizard.r;
        wizard.y = Math.random() * (canvas.height - 2 * wizard.r) + wizard.r;
        clampWizard();
    }

    function updateUI() {

        document.getElementById('coin-count').innerText = Math.floor(coins);
        document.getElementById('flower-count').innerText = flowers;
        document.getElementById('total-flower-count').innerText = totalFlowers;
        document.getElementById('food-count').innerText = petFood;
        document.getElementById('current-level').innerText = currentLevel;
        document.getElementById('label-level-text').innerText = t('labelLevel');
        document.getElementById('new-game-btn').innerText = t('btnNewGame');
        
        const maxP = Math.min(10, currentLevel);
        document.getElementById('pet-capacity-hint').innerText = `Pets: ${petsOwned.length} / ${maxP}`;

        const req = { f: 15 + currentLevel * 5, c: 20 + currentLevel * 8 };
        const nextBtn = document.getElementById('next-level-btn');
        if (currentLevel >= 50) {
            document.getElementById('next-req-text').innerText = t('maxL');
            nextBtn.style.display = 'none';
        } else {
            document.getElementById('next-req-text').innerText = t('nextReq').replace('{f}', req.f).replace('{c}', req.c);
            nextBtn.disabled = (flowers < req.f || coins < req.c);
        }
    }

    function goToNextLevel() {
        const req = { f: 15 + currentLevel * 5, c: 20 + currentLevel * 8 };
        if (flowers >= req.f && coins >= req.c) {
            coins -= req.c;
            flowers = Math.floor(flowers * GameConfig.keepPercent);
            currentLevel++;
            
            let rewardId = null;
            if (currentLevel === 2) rewardId = "Calico Cat";
            if (currentLevel === 3) rewardId = "Golden Lab";
            if (currentLevel === 5) rewardId = "White Fox";
            if (currentLevel === 7) rewardId = "Ruby Dragon";
            if (currentLevel === 10) rewardId = "Mini Pig";
            if (currentLevel === 14) rewardId = "Panda Bear";
            if (currentLevel === 18) rewardId = "Bluebird";

            if (rewardId) {
                const petData = ShopData.pets.find(p => p.id === rewardId);
                addPet(rewardId, true); 
                alert(t('rewardPet').replace('{n}', curLang==='zh'?petData.zh:petData.en));
            }

            if (document.activeElement) {
                document.activeElement.blur();
            }

            resetWorld();
            updateUI();
            saveGame();
        }
    }

    // 灵狐配色预设
    const WHITE_FOX_PATTERNS = [
        { body:'#ecf0f1', ear:'#d5dbdb', highlight:'#ffffff', eye:'#2c3e50', nose:'#e74c3c' },
        { body:'#bdc3c7', ear:'#95a5a6', highlight:'#ecf0f1', eye:'#7f8c8c' },
        { body:'#95a5a6', ear:'#7f8c8d', highlight:'#bdc3c7', eye:'#34495e' }
    ];

    // 荷兰猪花纹预设：每种都有底色+1-2块花斑+耳朵颜色+是否有背脊纹
    const GP_PATTERNS = [
        { base:'#f5e6c8', spots:['#6b3a1f','#3a1a05'], ear:'#f4a0a0', ridge:false }, // 奶白棕斑
        { base:'#e8d5b0', spots:['#1a1a1a','#8B4513'], ear:'#ffb6b6', ridge:true  }, // 米色黑棕
        { base:'#d4b896', spots:['#f0f0f0','#cc8844'], ear:'#f9c8c8', ridge:false }, // 棕白橙斑
        { base:'#f7f0e0', spots:['#4a2800','#4a2800'], ear:'#ffaaaa', ridge:true  }, // 白底深棕
        { base:'#c8a87a', spots:['#1a1a1a','#f5f0e8'], ear:'#f0b0b0', ridge:false }, // 橙底黑白
        { base:'#e6cfa0', spots:['#8b0000','#d2691e'], ear:'#ffc0cb', ridge:true  }, // 金色红棕
        { base:'#f0e8d8', spots:['#555555','#888888'], ear:'#ffb8c0', ridge:false }, // 白底灰斑
        { base:'#b8956a', spots:['#fff8f0','#d4a050'], ear:'#f8b8b8', ridge:true  }, // 深棕奶白
    ];

    // 灵猫花纹预设：三花猫配色（白底+橙黑花斑）
    const CAT_PATTERNS = [
        { body:'#fff8f0', orange:'#ff8c00', black:'#2d2d2d', earInner:'#ffb6c1' }, // 经典三花
        { body:'#f5f5f5', orange:'#ffa500', black:'#1a1a1a', earInner:'#ffc0cb' }, // 浅色三花
        { body:'#fff', orange:'#ff7f00', black:'#333', earInner:'#ffb6c1' },      // 白底三花
        { body:'#ffe4c4', orange:'#ff6600', black:'#1a0a00', earInner:'#ffaaaa' }, // 奶油三花
    ];

    // 金毛犬配色预设
    const GOLDEN_LAB_PATTERNS = [
        { body:'#f9c96a', ear:'#f1c40f', highlight:'#ffdc7a', nose:'#d48080', paw:'#e6b85c' }, // 金色
        { body:'#e6b85c', ear:'#d19e3e', highlight:'#f9c96a', nose:'#c0605a', paw:'#d4a96a' }, // 深金色
        { body:'#f1c40f', ear:'#d4a96a', highlight:'#f5d16d', nose:'#b05050', paw:'#f5d16d' }, // 标准金毛
        { body:'#f5d16d', ear:'#f9c96a', highlight:'#fff8dc', nose:'#d48080', paw:'#f9c96a' }  // 浅金色
    ];

    // 火龙配色预设
    const RUBY_DRAGON_PATTERNS = [
        { body: '#c0392b', eye: '#8b0000', scale: '#e74c3c', horn: '#7a1b00', flame: '#ff4500' },
        { body: '#e74c3c', eye: '#c0392b', scale: '#ff6b6b', horn: '#8b0000' }
    ];

    function addPet(id, free = false) {
        const maxP = Math.min(10, currentLevel);
        if (petsOwned.length >= maxP) {
            if (!free) alert(t('petLimit').replace('{m}', maxP));
            return;
        }
        const tmpl = ShopData.pets.find(p => p.id === id);
        const pet = { id: nextPetId++, templateId: id, color: tmpl.color, active: true, hunger: 100 };

        // 荷兰猪：随机分配花纹，保证每只都不同（用 nextPetId 偏移避免连续相同）
        if (id === 'Guinea Pig') {
            const idx = (petsOwned.filter(p=>p.templateId==='Guinea Pig').length + Math.floor(Math.random()*3)) % GP_PATTERNS.length;
            pet.gpPattern = idx;
            // 随机斑块位置参数，形成独特个体
            pet.gpSpot1 = { dx: (Math.random()-0.5)*10, dy: (Math.random()-0.5)*6, rx: 5+Math.random()*5, ry: 3+Math.random()*4 };
            pet.gpSpot2 = { dx: (Math.random()-0.5)*8,  dy: (Math.random()-0.5)*4, rx: 3+Math.random()*4, ry: 2+Math.random()*3 };
            pet.gpWhirl = Math.random() < 0.5; // 是否有头部漩涡毛
        }

        // 灵猫：随机分配花纹（三花猫配色）
        if (id === 'Calico Cat') {
            const idx = (petsOwned.filter(p=>p.templateId==='Calico Cat').length + Math.floor(Math.random()*3)) % CAT_PATTERNS.length;
            pet.colorPattern = idx;
        }

        // 金毛犬：随机分配配色
        if (id === 'Golden Lab') {
            const idx = (petsOwned.filter(p=>p.templateId==='Golden Lab').length + Math.floor(Math.random()*3)) % GOLDEN_LAB_PATTERNS.length;
            pet.colorPattern = idx;
        }

        // 火龙：随机分配配色
        if (id === 'Ruby Dragon') {
            const idx = (petsOwned.filter(p=>p.templateId==='Ruby Dragon').length + Math.floor(Math.random()*3)) % RUBY_DRAGON_PATTERNS.length;
            pet.colorPattern = idx;
        }
        petsOwned.push(pet);
        rebuildPetTrails();
    }

    // ---------- 绘图核心 ----------
    function drawStella() {
        const {x, y, anim, moving} = player;
        const bob = moving ? Math.sin(anim*0.2)*4 : 0;
        const outfit = ShopData.outfits.find(o => o.id === equipped.outfits);
        const hair = ShopData.hair.find(h => h.id === equipped.hair);
        const shoe = ShopData.shoes.find(s => s.id === equipped.shoes);

        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.beginPath(); ctx.ellipse(x, y+28, 15, 8, 0, 0, Math.PI*2); ctx.fill();

        let bodyColor = outfit.color;
        if (outfit.type === 'rainbow') bodyColor = `hsl(${Date.now()%360}, 70%, 60%)`;
        if (outfit.id === "Neon Runner") bodyColor = `hsl(${(Date.now()*0.2)%360}, 80%, 60%)`;
        
        if (outfit.type === 'sparkle' && Math.random() > 0.8) emitParticles(x, y, 'sparkle');
        if (outfit.type === 'trail' && moving) emitParticles(x, y, 'cloud');

        ctx.fillStyle = bodyColor;
        ctx.beginPath(); ctx.roundRect(x-16, y-8+bob, 32, 32, 10); ctx.fill();
        if (outfit.type === 'sparkle') {
            ctx.fillStyle = "white";
            for(let i=0; i<3; i++) ctx.fillRect(x-10+Math.random()*20, y+Math.random()*20+bob, 2, 2);
        }

        const hColor = (hair.color === 'rainbow' || hair.id === 'Rainbow Mix') ? `hsl(${Date.now()%360}, 75%, 60%)` : hair.color;
        ctx.fillStyle = hColor;

        if (hair.id === 'Candy Twintails') {
            const swing = Math.sin(anim*0.15) * 10;
            ctx.beginPath();
            ctx.ellipse(x-18, y-15+bob+swing, 8, 15, Math.PI/4, 0, Math.PI*2); ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x+18, y-15+bob-swing, 8, 15, -Math.PI/4, 0, Math.PI*2); ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y-22+bob, 18, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(x-18, y-22+bob, 36, 12);

        ctx.fillStyle = "#f7d9aa";
        ctx.beginPath(); ctx.arc(x, y-18+bob, 13, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#333";
        ctx.fillRect(x-5, y-20+bob, 2, 3); ctx.fillRect(x+3, y-20+bob, 2, 3);

        if (shoe.id === "Rainbow Sneakers" && moving && player.anim % 3 === 0) {
            emitParticles(x, y, 'rainbow-mark');
        }
    }

    function drawWizard() {
        if (wizardHidden) return; // don't draw if hidden during cooldown
        const pulse = Math.sin(Date.now() * 0.005);
        ctx.strokeStyle = `rgba(138, 43, 226, ${0.3 + pulse*0.1})`;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(wizard.x, wizard.y, wizard.r + pulse*5, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = `rgba(138, 43, 226, ${0.1 + pulse*0.05})`;
        ctx.fill();
        ctx.fillStyle = "rgba(138, 43, 226, 0.8)";
        ctx.beginPath(); ctx.arc(wizard.x, wizard.y, wizard.innerR, 0, Math.PI*2); ctx.fill();
    }

    // 绘制荷兰猪：圆润矮胖体型，三角小耳，花斑，短鼻，胡须
    function drawGuineaPig(cx, cy, pet) {
        const pat = GP_PATTERNS[pet.gpPattern || 0];
        const s1 = pet.gpSpot1 || { dx:0, dy:0, rx:6, ry:4 };
        const s2 = pet.gpSpot2 || { dx:6, dy:3, rx:4, ry:3 };
        const bob = 0; // 可接入动画偏移

        ctx.save();
        ctx.translate(cx, cy);

        // --- 阴影 ---
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.beginPath(); ctx.ellipse(0, 9, 12, 5, 0, 0, Math.PI*2); ctx.fill();

        // --- 耳朵（在身体之下层，略靠上） ---
        ctx.fillStyle = pat.ear;
        // 左耳
        ctx.beginPath(); ctx.ellipse(-9, -7, 5, 4, -0.4, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#c0605a';
        ctx.beginPath(); ctx.ellipse(-9, -7, 3, 2.2, -0.4, 0, Math.PI*2); ctx.fill();
        // 右耳
        ctx.fillStyle = pat.ear;
        ctx.beginPath(); ctx.ellipse(9, -7, 5, 4, 0.4, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#c0605a';
        ctx.beginPath(); ctx.ellipse(9, -7, 3, 2.2, 0.4, 0, Math.PI*2); ctx.fill();

        // --- 身体主色（圆润椭圆） ---
        ctx.fillStyle = pat.base;
        ctx.beginPath(); ctx.ellipse(0, 2, 13, 10, 0, 0, Math.PI*2); ctx.fill();

        // --- 花斑1 ---
        ctx.fillStyle = pat.spots[0];
        ctx.beginPath(); ctx.ellipse(s1.dx, s1.dy, s1.rx, s1.ry, 0.3, 0, Math.PI*2); ctx.fill();

        // --- 花斑2 ---
        ctx.fillStyle = pat.spots[1];
        ctx.beginPath(); ctx.ellipse(-s2.dx+2, s2.dy+2, s2.rx, s2.ry, -0.2, 0, Math.PI*2); ctx.fill();

        // --- 背脊纹（部分品种）---
        if (pat.ridge) {
            ctx.strokeStyle = 'rgba(0,0,0,0.12)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-6, -5); ctx.quadraticCurveTo(0, -11, 6, -5);
            ctx.stroke();
        }

        // --- 头部（叠在身体前面）---
        ctx.fillStyle = pat.base;
        ctx.beginPath(); ctx.ellipse(0, -6, 9, 8, 0, 0, Math.PI*2); ctx.fill();

        // 头部花斑（与身体花斑颜色对应，增加整体感）
        ctx.fillStyle = pat.spots[0] + 'bb'; // 半透明
        ctx.beginPath(); ctx.ellipse(s1.dx*0.4, -6+s1.dy*0.3, s1.rx*0.7, s1.ry*0.6, 0, 0, Math.PI*2); ctx.fill();

        // --- 漩涡毛（额头） ---
        if (pet.gpWhirl) {
            ctx.strokeStyle = 'rgba(0,0,0,0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(0, -10, 2.5, 0, Math.PI * 1.6);
            ctx.stroke();
        }

        // --- 眼睛（大圆眼，荷兰猪特征）---
        ctx.fillStyle = '#1a0a00';
        ctx.beginPath(); ctx.arc(-3.5, -7, 2.2, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(3.5, -7, 2.2, 0, Math.PI*2); ctx.fill();
        // 眼睛高光
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath(); ctx.arc(-2.8, -7.7, 0.8, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(4.2, -7.7, 0.8, 0, Math.PI*2); ctx.fill();

        // --- 鼻子（荷兰猪特征：扁圆鼻） ---
        ctx.fillStyle = '#d48080';
        ctx.beginPath(); ctx.ellipse(0, -3, 3, 2, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#b05050';
        ctx.fillRect(-1.5, -3.2, 1, 1.5); ctx.fillRect(0.5, -3.2, 1, 1.5); // 鼻孔

        // --- 嘴巴（W形小嘴）---
        ctx.strokeStyle = '#8b4040';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2.5, -1.5); ctx.lineTo(-0.8, -0.5); ctx.lineTo(0, -1.2); ctx.lineTo(0.8, -0.5); ctx.lineTo(2.5, -1.5);
        ctx.stroke();

        // --- 胡须 ---
        ctx.strokeStyle = 'rgba(200,180,150,0.7)';
        ctx.lineWidth = 0.8;
        [-1, 0, 1].forEach(row => {
            ctx.beginPath(); ctx.moveTo(-3, -2+row*1.2); ctx.lineTo(-9, -3+row*1.5); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(3, -2+row*1.2); ctx.lineTo(9, -3+row*1.5); ctx.stroke();
        });

        // --- 四条小短腿 ---
        ctx.fillStyle = pat.base;
        [[-7,8],[-3,10],[3,10],[7,8]].forEach(([lx, ly]) => {
            ctx.beginPath(); ctx.ellipse(lx, ly, 3, 2.5, 0, 0, Math.PI*2); ctx.fill();
        });

        ctx.restore();
    }

    // 绘制灵猫：经典侧面蹲坐形象，三花猫配色
    function drawSpiritCat(cx, cy, pet) {
        const pat = CAT_PATTERNS[pet.colorPattern || 0];
        
        ctx.save();
        ctx.translate(cx, cy);

        // --- 阴影 ---
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.beginPath(); ctx.ellipse(0, 12, 14, 5, 0, 0, Math.PI*2); ctx.fill();

        // --- 尾巴（向后弯曲）---
        ctx.strokeStyle = pat.body;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(10, 5);
        ctx.quadraticCurveTo(18, 0, 16, -8);
        ctx.quadraticCurveTo(14, -15, 10, -12);
        ctx.stroke();

        // --- 后腿（蹲坐姿势）---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(6, 8, 8, 5, 0.3, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-2, 10, 6, 4, -0.2, 0, Math.PI*2); ctx.fill();

        // --- 身体（椭圆形）---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI*2); ctx.fill();

        // --- 身体花斑（橙色和黑色）---
        ctx.fillStyle = pat.orange;
        ctx.beginPath(); ctx.ellipse(-5, -2, 5, 4, 0.5, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = pat.black;
        ctx.beginPath(); ctx.ellipse(4, 1, 4, 3, -0.3, 0, Math.PI*2); ctx.fill();

        // --- 头部 ---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(-8, -8, 10, 9, 0, 0, Math.PI*2); ctx.fill();

        // --- 头部花斑 ---
        ctx.fillStyle = pat.orange;
        ctx.beginPath(); ctx.ellipse(-10, -12, 4, 3, 0.5, 0, Math.PI*2); ctx.fill();

        // --- 耳朵（三角形）---
        ctx.fillStyle = pat.body;
        // 左耳
        ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, -22); ctx.lineTo(-10, -16); ctx.closePath(); ctx.fill();
        // 右耳
        ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-2, -23); ctx.lineTo(-2, -15); ctx.closePath(); ctx.fill();

        // 耳朵内部
        ctx.fillStyle = pat.earInner;
        ctx.beginPath(); ctx.moveTo(-14, -15); ctx.lineTo(-16, -20); ctx.lineTo(-11, -16); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-6, -16); ctx.lineTo(-4, -21); ctx.lineTo(-3, -16); ctx.closePath(); ctx.fill();

        // --- 眼睛（杏仁形）---
        ctx.fillStyle = '#2d1b0a';
        ctx.beginPath(); ctx.ellipse(-11, -9, 2.5, 3, 0, 0, Math.PI*2); ctx.fill();
        // 瞳孔（竖直）
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(-11, -9, 1, 2.2, 0, 0, Math.PI*2); ctx.fill();
        // 眼睛高光
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-10, -10, 1, 0, Math.PI*2); ctx.fill();

        // --- 鼻子 ---
        ctx.fillStyle = '#ff9999';
        ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-16, -5); ctx.lineTo(-14, -4); ctx.closePath(); ctx.fill();

        // --- 嘴巴 ---
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-13, -2); ctx.lineTo(-11, -3); ctx.stroke();

        // --- 胡须（3根）---
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(-20, -6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(-21, -3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-12, -3); ctx.lineTo(-20, -1); ctx.stroke();

        // --- 前腿（直立）---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(-10, 10, 3, 6, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-6, 10, 3, 6, 0, 0, Math.PI*2); ctx.fill();

        // --- 肉垫 ---
        ctx.fillStyle = '#ffcccc';
        ctx.beginPath(); ctx.ellipse(-10, 14, 2, 1.5, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-6, 14, 2, 1.5, 0, 0, Math.PI*2); ctx.fill();

        ctx.restore();
    }

    // 绘制金毛犬：金毛犬特征（长耳朵、蓬松毛发、下垂的耳朵）
    function drawGoldenLab(cx, cy, pet) {
        const pat = GOLDEN_LAB_PATTERNS[pet.colorPattern || 0];
        
        ctx.save();
        ctx.translate(cx, cy);

        // --- 阴影 ---
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.beginPath(); ctx.ellipse(0, 12, 14, 5, 0, 0, Math.PI*2); ctx.fill();

        // --- 尾巴（蓬松，向下弯曲）---
        ctx.strokeStyle = pat.body;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(10, 5);
        ctx.quadraticCurveTo(18, 0, 16, -8);
        ctx.quadraticCurveTo(14, -15, 10, -12);
        ctx.stroke();

        // --- 后腿 ---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(6, 8, 8, 5, 0.3, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-2, 10, 6, 4, -0.2, 0, Math.PI*2); ctx.fill();

        // --- 身体（蓬松的金毛）---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI*2); ctx.fill();

        // --- 胸部（蓬松的毛发）---
        ctx.fillStyle = pat.highlight;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI*2); ctx.fill();

        // --- 头部 ---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(-8, -8, 10, 9, 0, 0, Math.PI*2); ctx.fill();

        // --- 耳朵（长而下垂的耳朵）---
        ctx.fillStyle = pat.ear;
        // 左耳（下垂）
        ctx.beginPath(); 
        ctx.moveTo(-14, -14); 
        ctx.quadraticCurveTo(-18, -22, -10, -16);
        ctx.quadraticCurveTo(-6, -20, -10, -14); 
        ctx.closePath(); 
        ctx.fill();

        // 右耳（下垂）
        ctx.beginPath(); 
        ctx.moveTo(-6, -15); 
        ctx.quadraticCurveTo(-2, -23, -2, -15); 
        ctx.quadraticCurveTo(2, -19, -6, -15); 
        ctx.closePath(); 
        ctx.fill();

        // --- 眼睛（温和的金毛犬眼睛）---
        ctx.fillStyle = '#2d1b0a';
        ctx.beginPath(); ctx.ellipse(-11, -9, 2.5, 3, 0, 0, Math.PI*2); ctx.fill();
        // 瞳孔（温和的椭圆形）
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(-11, -9, 1, 2.2, 0, 0, Math.PI*2); ctx.fill();
        // 眼睛高光
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-10, -10, 1, 0, Math.PI*2); ctx.fill();

        // --- 鼻子 ---
        ctx.fillStyle = pat.nose;
        ctx.beginPath(); ctx.arc(-14, -6, 3, 0, Math.PI*2); ctx.fill();

        // --- 嘴巴 ---
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-13, -2); ctx.lineTo(-11, -3); ctx.stroke();

        // --- 前腿（直立）---
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(-10, 10, 3, 6, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-6, 10, 3, 6, 0, 0, Math.PI*2); ctx.fill();

        // --- 肉垫 ---
        ctx.fillStyle = pat.paw;
        ctx.beginPath(); ctx.ellipse(-10, 14, 2, 1.5, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-6, 14, 2, 1.5, 0, 0, Math.PI*2); ctx.fill();

        ctx.restore();
    }

    function emitParticles(x, y, type) {
        if (type === 'fire') particles.push(new Particle(x, y+25, '#ff4500', (Math.random()-0.5)*2, Math.random()*2, 20, 4));
        else if (type === 'bubble') particles.push(new Particle(x, y+25, '#a2d2ff', (Math.random()-0.5)*1, -Math.random()*2, 40, 5));
        else if (type === 'star') particles.push(new Particle(x, y+25, '#ffd700', (Math.random()-0.5)*3, (Math.random()-0.5)*3, 15, 3));
        else if (type === 'foot') particles.push(new Particle(x, y+28, 'rgba(0,0,0,0.1)', 0, 0, 50, 4));
        else if (type === 'sparkle') particles.push(new Particle(x+(Math.random()-0.5)*30, y+(Math.random()-0.5)*30, '#fff', 0, -1, 20, 2));
        else if (type === 'cloud') particles.push(new Particle(x, y+25, 'rgba(255,255,255,0.4)', (Math.random()-0.5)*1, -0.5, 30, 8));
        else if (type === 'rainbow-mark') {
            const hue = (Date.now() * 0.5) % 360;
            particles.push(new Particle(x, y+28, `hsl(${hue}, 80%, 60%)`, 0, 0, 45, 6));
        }
    }

    class Particle {
        constructor(x, y, c, vx, vy, l, s) { Object.assign(this, {x,y,c,vx,vy,l,maxL:l,s}); }
        update() { this.x += this.vx; this.y += this.vy; this.l--; }
        draw(ctx) {
            ctx.globalAlpha = this.l / this.maxL;
            ctx.fillStyle = this.c; ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI*2); ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function generateMathQuestion(level) {
        // Decide whether to use an English question (mix with math)
        // English questions appear with a fixed 50% probability before level 16.
        // After level 16 they are still 50% chance but chosen from the full pool (any level).
        const engProb = 0.5;
        if (Math.random() < engProb) {
            const eligible = level < 16
                ? EnglishQuestions.filter(q => q.level <= level)
                : EnglishQuestions; // all English questions after level 16
            if (eligible.length > 0) {
                const sel = eligible[Math.floor(Math.random() * eligible.length)];
                return { q: sel.question, a: sel.answer, options: sel.options, explanation: sel.explanation, type: 'english' };
            }
        }
        // fallback to math question generation as before

        let q, a, type;

        // 第一步：根据等级决定运算类型池（加减乘除）
        let opsPool = [];
        if (level <= 3)      opsPool = ['add'];           // L1-3: 仅加法
        else if (level <= 6) opsPool = ['add', 'sub'];    // L4-6: 加减法
        else if (level <= 9) opsPool = ['add', 'sub', 'mul'];      // L7-9: 加减乘
        else                 opsPool = ['add', 'sub', 'mul', 'div'];// L10+: 全运算

        const opType = opsPool[Math.floor(Math.random() * opsPool.length)];

        // 第二步：根据等级决定应用题出现概率
        // 设计思路：从 L5 开始引入应用题，L10+ 达到 70%
        let wordProb = 0;
        if (level >= 5) {
            wordProb = Math.min(0.7, 0.1 * (level - 4)); // L5:10%, L6:20%, ..., L13+:70%
        }

        const isWordProblem = Math.random() < wordProb;

        if (isWordProblem) {
            // 应用题模式：使用 generateWordProblemForOp 生成对应运算的情境题
            const wordProbResult = generateWordProblemForOp(opType, level);
            return { q: wordProbResult.q, a: wordProbResult.a, type: 'word' };
        } else {
            // 普通计算题模式

            if (opType === 'add') {
                let max = level <= 1 ? 10 : level <= 3 ? 20 : 100;
                let n1 = 1 + Math.floor(Math.random() * (max - 1));
                let n2 = 1 + Math.floor(Math.random() * (max - n1));
                q = `${n1} + ${n2}`; a = n1 + n2;

            } else if (opType === 'sub') {
                let max = level <= 4 ? 20 : level <= 5 ? 50 : 100;
                let n1 = 2 + Math.floor(Math.random() * (max - 2));
                let n2 = 1 + Math.floor(Math.random() * (n1 - 1));
                q = `${n1} - ${n2}`; a = n1 - n2;

            } else if (opType === 'mul') {
                let maxFactor = level <= 8 ? 5 : 9;
                let n1 = 2 + Math.floor(Math.random() * (maxFactor - 1));
                let n2 = 2 + Math.floor(Math.random() * (maxFactor - 1));
                q = `${n1} × ${n2}`; a = n1 * n2;

            } else { // div
                let maxDiv = level <= 14 ? 5 : 9;
                let n2 = 2 + Math.floor(Math.random() * (maxDiv - 1));
                let n1 = n2 * (2 + Math.floor(Math.random() * 8));
                q = `${n1} ÷ ${n2}`; a = n1 / n2;
            }

            return { q, a, opType };
        }
    }

    // Generate word problems for a specific operation (called from generateMathQuestion)
    function generateWordProblemForOp(op, level) {
        const lang = curLang;
        
        // Generate numbers based on level difficulty and operation type
        let n1, n2;
        const maxVal = Math.min(50, level * 4);
        
        if (op === 'add') {
            n1 = Math.floor(Math.random() * Math.max(maxVal/2, 10)) + 1;
            n2 = Math.floor(Math.random() * Math.max(maxVal/2, 10)) + 1;
        } else if (op === 'sub') {
            n1 = Math.floor(Math.random() * maxVal) + 5;
            n2 = Math.floor(Math.random() * (n1 - 1)) + 1;
        } else if (op === 'mul') {
            const limit = level < 8 ? 6 : 9;
            n1 = Math.floor(Math.random() * limit) + 1;
            n2 = Math.floor(Math.random() * limit) + 1;
        } else { // div
            const divisorLimit = level < 14 ? 5 : 9;
            n2 = Math.floor(Math.random() * (divisorLimit - 1)) + 2;
            const quotient = Math.floor(Math.random() * 8) + 1;
            n1 = n2 * quotient;
        }
        
        // Initialize variables
        let question, answerVal;
        
        // English word problems only
        
        const getRandomScenario = (arr) => {
            return arr[Math.floor(Math.random() * arr.length)][0];
        };
        
        if (op === 'add') {
            question = getRandomScenario([
                ['Tom has ${n1} apples and gets ${n2} more. How many does he have now?'],
                ['There are ${n1} red flowers and ${n2} yellow flowers in the garden. Total flowers?'],
                ['The shelf has ${n1} story books and ${n2} comic books. Total books?']
            ]);
        } else if (op === 'sub') {
            question = getRandomScenario([
                ['Sarah had ${n1} candies and ate ${n2}. How many are left?'],
                ['There were ${n1} birds on a tree. ${n2} flew away. Birds remaining?'],
                ['John bought ${n1} pencils and used ${n2}. Pencils left?']
            ]);
        } else if (op === 'mul') {
            question = getRandomScenario([
                ['There are ${n1} boxes with ${n2} balls in each. Total balls?'],
                ['Tom reads ${n1} pages daily for ${n2} days. Total pages read?'],
                ['Each plate has ${n1} apples. With ${n2} plates, total apples?']
            ]);
        } else { // div
            question = getRandomScenario([
                ['Tom shares ${n1} candies equally among ${n2} friends. Each gets how many?'],
                ['The teacher has ${n1} pencils for ${n2} students. Pencils per student?'],
                ['${n1} apples in ${n2} baskets. Apples per basket?']
            ]);
        }
        
        // Replace ${n1} and ${n2} with actual values (now question is guaranteed to be a string)
        question = question.replace('${n1}', n1).replace('${n2}', n2);
        
        // Calculate answer value (already declared above)
        if (op === 'add') answerVal = n1 + n2;
        else if (op === 'sub') answerVal = n1 - n2;
        else if (op === 'mul') answerVal = n1 * n2;
        else answerVal = n1 / n2;
        
        return { q: question, a: answerVal, type: 'word' };
    }

    function startMath() {
        mathActive = true; selectedMathIndex = 0;
        
        const modal = document.getElementById('math-modal');
        const feedbackBox = document.getElementById('feedback-box');
        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        
        if (modal && feedbackBox && questionText && optionsContainer) {
            modal.style.display = 'block';
            feedbackBox.innerText = '';
            const hintEl = document.getElementById('question-hint');
            if (hintEl) hintEl.innerText = '';

        } else {
            console.error("Math modal elements missing!");
            return;
        }




        // 显示当前题型提示
        const levelHint = document.getElementById('math-level-hint');
        if (levelHint) {
            const hints = {
                zh: ['','10以内加法','20以内加法','50以内加法','20以内减法','50以内减法','100以内减法',
                     '小乘法表(1-5)','小乘法表(1-5)','99乘法表','加减乘混合','加减乘混合','加减乘混合',
                     '乘除混合','乘除混合','乘除混合','综合练习','综合练习','综合练习','综合练习','综合练习'],
                en: ['','Add ≤10','Add ≤20','Add ≤50','Sub ≤20','Sub ≤50','Sub ≤100',
                     'Times 1-5','Times 1-5','Times 1-9','Mixed +-×','Mixed +-×','Mixed +-×',
                     'Mixed ×÷','Mixed ×÷','Mixed ×÷','All Ops','All Ops','All Ops','All Ops','All Ops']
            };
            const idx = Math.min(currentLevel, 20);
            levelHint.innerText = (hints[curLang] || hints.zh)[idx];
        }
        
        const result = generateMathQuestion(currentLevel);
        const q = result.q, a = result.a;
        
        // Determine options: if English question provides its own options, use them; otherwise generate as before
        let opts;
        if (result.type === 'english') {
            // include provided options and ensure the correct answer is among them
            opts = [...result.options];
            if (!opts.includes(result.a)) opts.push(result.a);
            // ensure we have 4 options; add simple placeholder strings if needed
            const placeholderPool = ['Option A','Option B','Option C','Option D'];
            let phIdx = 0;
            while (opts.length < 4) {
                const ph = placeholderPool[phIdx % placeholderPool.length];
                if (ph !== result.a && !opts.includes(ph)) opts.push(ph);
                phIdx++;
            }
        } else {
            // Generate dummy options later
            opts = [a];
        }
        
        // Display question - word problems and English questions don't need " = ?" suffix
        document.getElementById('question-text').innerText = 
            (result.type === 'word' || result.type === 'english') ? q : (q + " = ?");
        // For non-English, generate distractors if needed
        if (result.type !== 'english') {
            // 生成干扰选项（确保合理范围，避免负数和0）
            let attempts = 0;
            while (opts.length < 4 && attempts < 200) {
                attempts++;
                let delta;
                if (a <= 10)       delta = Math.floor(Math.random() * 5) + 1;
                else if (a <= 30)  delta = Math.floor(Math.random() * 8) + 1;
                else               delta = Math.floor(Math.random() * 12) + 1;
                let o = a + (Math.random() < 0.5 ? delta : -delta);
                if (o > 0 && o !== a && !opts.includes(o)) opts.push(o);
            }
        }
        
        opts.sort(() => Math.random() - 0.5);
        // Show hint for English questions (use explanation as hint)
        const hintEl = document.getElementById('question-hint');
        if (hintEl) {
            if (result.type === 'english' && result.explanation) {
                hintEl.innerText = result.explanation;
            } else {
                hintEl.innerText = '';
            }
        }


        const container = document.getElementById('options-container');
         container.innerHTML = '';
        opts.forEach((o, i) => {
             const btn = document.createElement('button');
             btn.className = 'option-btn';
             btn.innerText = o;
             if (i === 0) btn.classList.add('keyboard-focus');
              btn.onclick = () => { 
                  checkMathAns(o, a); 
              };
             container.appendChild(btn);
        });
    }

    function checkMathAns(input, correct) {
        const fb = document.getElementById('feedback-box'); 

        if (!fb) { console.error("No feedback-box found! Proceeding without it"); }
        

        if (input === correct) {
            // hide wizard and set cooldown so it won't immediately trigger another question
            wizardHidden = true;
            wizardDisabledUntil = Date.now() + 2000; // cooldown ~2s to avoid rapid re-trigger


            if (fb) { fb.innerText = t('correct'); fb.style.color = "green"; }
            coins += 10; flowers++; totalFlowers++;
            
            const petalC = `hsl(${Math.random()*360}, 70%, 75%)`;
            garden.push({
                x: player.x, 
                y: player.y, 
                color: petalC,
                centerColor: '#ffeb3b',
                angle: Math.random() * Math.PI,
                isNewFlower: true
            });
        } else {
            if (fb) { fb.innerText = t('wrong').replace('{a}', correct); fb.style.color = "red"; }
            const btns = document.querySelectorAll('.option-btn');
            btns.forEach(b => {
                if (b.innerText == correct) b.classList.add('correct-highlight');
            });
            // Also hide wizard on wrong answer to prevent immediate re-trigger
            wizardHidden = true;
            wizardDisabledUntil = Date.now() + 2000; // cooldown ~2s even on wrong answers to prevent spam
        }

        const revealDelay = input === correct ? 1200 : wrongRevealMs;

        setTimeout(() => {
            const modal = document.getElementById('math-modal');
            if (modal) {
                modal.style.display = 'none';
            } else {
                console.error("Modal is null in setTimeout - it may have been removed from DOM!");
            }
            mathActive = false;
            updateUI();
        }, revealDelay);
    }



    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        trees.forEach(t => {
            ctx.fillStyle = "#5d3a1a"; ctx.fillRect(t.x-8, t.y, 16, 25);
            ctx.fillStyle = "#4caf50"; ctx.beginPath(); ctx.arc(t.x, t.y-10, t.size, 0, Math.PI*2); ctx.fill();
        });
        
        garden.forEach(f => {
            if(f.isNewFlower) {
                ctx.save();
                ctx.translate(f.x, f.y);
                ctx.rotate(f.angle);
                ctx.fillStyle = f.color;
                for(let i=0; i<5; i++) {
                    ctx.rotate(Math.PI * 2 / 5);
                    ctx.beginPath();
                    ctx.ellipse(0, 6, 4, 7, 0, 0, Math.PI*2);
                    ctx.fill();
                }
                ctx.fillStyle = f.centerColor;
                ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI*2); ctx.fill();
                ctx.restore();
            } else {
                ctx.fillStyle = f.color; ctx.beginPath(); ctx.arc(f.x, f.y, 5, 0, Math.PI*2); ctx.fill();
            }
        });

        drawWizard();

        player.moving = false;
        if (!menuOpen && !mathActive && !petPanelOpen && !debugOpen) {
            // 键盘控制
            if (keys['ArrowLeft']) { player.x -= player.speed; player.moving = true; }
            if (keys['ArrowRight']) { player.x += player.speed; player.moving = true; }
            if (keys['ArrowUp']) { player.y -= player.speed; player.moving = true; }
            if (keys['ArrowDown']) { player.y += player.speed; player.moving = true; }
            
            // 鼠标点击移动
            if (mouseTarget) {
                const dx = mouseTarget.x - player.x;
                const dy = mouseTarget.y - player.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist > player.speed) {
                    player.x += (dx / dist) * player.speed;
                    player.y += (dy / dist) * player.speed;
                    player.moving = true;
                } else {
                    // 到达目标
                    player.x = mouseTarget.x;
                    player.y = mouseTarget.y;
                    mouseTarget = null;
                }
            }
            
			clampPlayer();   // 新增：边界限制
        }

        if (player.moving) {
            player.idleTime = 0;
            player.anim++;
            const sEffect = ShopData.shoes.find(s => s.id === equipped.shoes).effect;
            if (player.anim % 5 === 0) emitParticles(player.x, player.y, sEffect);
            
            playerTrail.unshift({x:player.x, y:player.y});
            if(playerTrail.length > 200) playerTrail.pop();
        } else {
            player.idleTime += 16.6;
        }

        let now = Date.now();
        let hungerFactor = 1;
        if (coins < 55) hungerFactor = 0;
        else if (coins < 105) hungerFactor = 0.5;

        if (now - lastHungerTick > 3000) { 
            let changed = false;
            petsOwned.forEach(p => {
                if (p.active) { 
                    p.hunger = Math.max(0, p.hunger - (0.5 * hungerFactor));
                    if (p.hunger < 40 && petFood > 0) {
                        p.hunger = Math.min(100, p.hunger + 30);
                        petFood--;
                    }
                    if (p.hunger <= 0) {
                        p.active = false;
                        changed = true;
                    }
                }
            });
            if(changed) rebuildPetTrails();
            lastHungerTick = now;
            updateUI();
        }

        const activePets = petsOwned.filter(p => p.active && p.hunger > 10);
        
        if (!petPaused) {
        activePets.forEach((p, i) => {
            if (!petTrails[i]) petTrails[i] = {x:player.x, y:player.y, roamX: 0, roamY: 0};
            
            let target;
            if (player.moving) {
                target = playerTrail[Math.min((i+1)*25, playerTrail.length-1)] || {x:player.x, y:player.y};
            } else if (player.idleTime < 2000) {
                const angle = (i / activePets.length) * Math.PI * 2;
                target = { 
                    x: player.x + Math.cos(angle) * 45, 
                    y: player.y + Math.sin(angle) * 35 
                };
            } else {
                if (Math.random() < 0.03) { 
                    if (Math.random() < 0.3 && (trees.length > 0 || garden.length > 0)) {
                        const targets = [...trees, ...garden];
                        const nearObj = targets[Math.floor(Math.random() * targets.length)];
                        petTrails[i].roamX = (nearObj.x - player.x) + (Math.random()-0.5)*20;
                        petTrails[i].roamY = (nearObj.y - player.y) + (Math.random()-0.5)*20;
                    } else {
                        petTrails[i].roamX = (Math.random() - 0.5) * 250;
                        petTrails[i].roamY = (Math.random() - 0.5) * 180;
                    }
                }
                
                let distToPlayer = Math.hypot(petTrails[i].roamX, petTrails[i].roamY);
                if (distToPlayer < 50) {
                    petTrails[i].roamX *= 1.5;
                    petTrails[i].roamY *= 1.5;
                }

                target = { 
                    x: player.x + petTrails[i].roamX, 
                    y: player.y + petTrails[i].roamY 
                };
            }

            const lerpSpeed = player.moving ? 0.15 : 0.05;
            petTrails[i].x += (target.x - petTrails[i].x) * lerpSpeed;
            petTrails[i].y += (target.y - petTrails[i].y) * lerpSpeed;
        });
        }

        for(let i=particles.length-1; i>=0; i--) {
            particles[i].update(); particles[i].draw(ctx);
            if(particles[i].l <= 0) particles.splice(i, 1);
        }

        drawStella();
        
        // 绘制鼠标目标指示器
        if (mouseTarget) {
            const pulse = Math.sin(Date.now() * 0.01) * 0.3 + 0.7;
            ctx.strokeStyle = `rgba(255, 255, 255, ${pulse})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(mouseTarget.x, mouseTarget.y, 8, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(mouseTarget.x, mouseTarget.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${pulse * 0.5})`;
            ctx.fill();
        }
        
        activePets.forEach((p, i) => {
            if(petTrails[i]) {
                if (p.templateId === 'Guinea Pig') {
                    drawGuineaPig(petTrails[i].x, petTrails[i].y, p);
                } else if (p.templateId === 'Calico Cat') {
                    drawSpiritCat(petTrails[i].x, petTrails[i].y, p);
                } else if (p.templateId === 'Golden Lab') {
                    drawGoldenLab(petTrails[i].x, petTrails[i].y, p);
                } else if (p.templateId === 'White Fox') {
                    drawWhiteFox(petTrails[i].x, petTrails[i].y, p);
                } else if (p.templateId === 'Ruby Dragon') {
                    drawRubyDragon(petTrails[i].x, petTrails[i].y, p);
                } else {
                    ctx.fillStyle = p.color; ctx.beginPath(); ctx.ellipse(petTrails[i].x, petTrails[i].y, 10, 8, 0, 0, Math.PI*2); ctx.fill();
                }
            }
        });

        // Reset hidden flag when cooldown expires
        if (wizardHidden && Date.now() > wizardDisabledUntil) {
            repositionWizard();
            wizardHidden = false;
        }
        
        // Only trigger math question if wizard is visible and not in cooldown

        const wizardDistance = Math.hypot(player.x-wizard.x, player.y-wizard.y);
        const canTriggerWizard = !wizardHidden && wizardDistance < wizard.r && !mathActive && !menuOpen && Date.now() > wizardDisabledUntil;
        
        if (canTriggerWizard) {
            startMath();
        }


        requestAnimationFrame(gameLoop);
    }

    // 鼠标点击移动功能
    canvas.addEventListener('click', (e) => {
        if (mathActive || menuOpen || petPanelOpen || debugOpen) return;
        
        const rect = canvas.getBoundingClientRect();
        const targetX = e.clientX - rect.left;
        const targetY = e.clientY - rect.top;
        
        // 设置目标位置
        mouseTarget = { x: targetX, y: targetY };
    });

    window.onkeydown = (e) => {
        keys[e.key] = true;
        
        // 按方向键时清除鼠标目标
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
            mouseTarget = null;
        }
        
        if (mathActive) {
            const btns = document.querySelectorAll('.option-btn');
            btns[selectedMathIndex]?.classList.remove('keyboard-focus');
            if (e.key === 'ArrowDown') selectedMathIndex = (selectedMathIndex + 1) % btns.length;
            if (e.key === 'ArrowUp') selectedMathIndex = (selectedMathIndex - 1 + btns.length) % btns.length;
            btns[selectedMathIndex]?.classList.add('keyboard-focus');
            if (e.key === 'Enter' || e.key === ' ') btns[selectedMathIndex]?.click();
        } else {
            if (e.key.toLowerCase() === 'c') {
                if(menuOpen) closeAllModals(); else toggleShop();
            }
            if (e.key.toLowerCase() === 'p') {
                if(petPanelOpen) closeAllModals(); else togglePets();
            }
        }
    };
    window.onkeyup = (e) => keys[e.key] = false;

    function toggleShop() { closeAllModals(); menuOpen = true; document.getElementById('wardrobe').style.display='block'; renderShop(); }
    function togglePets() { closeAllModals(); petPanelOpen = true; document.getElementById('pet-panel').style.display='block'; renderPetPanel(); }
    
    function toggleDebug() { 
        const now = new Date();
        const y = String(now.getFullYear()).slice(-1);
        const m = String(now.getMonth() + 1).slice(-1);
        const d = String(now.getDate()).slice(-1);
        const dynamicPw = d + m + y; 

        const pw = prompt(curLang === 'zh' ? "请输入管理密码：" : "Enter Admin Password:");
        if (pw === dynamicPw) {
            closeAllModals(); debugOpen = true; 
            document.getElementById('debug-modal').style.display='block'; 
        } else if (pw !== null) {
            alert(curLang === 'zh' ? "密码错误！" : "Wrong Password!");
        }
    }
    
    function togglePetPause() {
        petPaused = !petPaused;
        const button = document.getElementById('toggle-pet-pause');
        if (button) {
            button.innerText = petPaused ? '▶️ Resume Pets' : '⏸️ Pause Pets';
        }
    }
    
    function closeAllModals() { 
        // Check math-modal before hiding others
        const mathModal = document.getElementById('math-modal');
        if (mathModal && mathActive && !wizardHidden) {
            console.warn("closeAllModals called while mathActive=true - resetting immediately");
            mathActive = false;
            const fb = document.getElementById('feedback-box');
            const qt = document.getElementById('question-text');
            const oc = document.getElementById('options-container');
            if (fb && qt && oc) {
                mathModal.style.display = 'none';
            } else {
                console.error("Math modal children missing, can't close it safely");
            }
        } else if (!mathModal) {
            console.error("Math modal not found!");
        }
        
        // Hide other modals
        const modals = document.querySelectorAll('.modal:not(#math-modal)');
        modals.forEach(m => { m.style.display='none'; });
        
        menuOpen=petPanelOpen=false; debugOpen=false;
    }

    
    function renderShop() {
        document.getElementById('shop-title').innerText = t('shopTitle');
        const container = document.getElementById('shop-container');
        container.innerHTML = '';
        ['supplies', 'outfits', 'shoes', 'hair', 'pets'].forEach(cat => {
            const unlocked = ShopData[cat].filter(i => i.unlock <= currentLevel);
            const h = document.createElement('div'); 
            h.style="font-weight:bold; margin:15px 0 5px; color:#8d5524; border-bottom:1px solid #eeddbb"; 
            
            // 修复商店分类标题显示 bug: supplies 特殊处理映射到 cat_supply，其余分类去除末尾s
            let catKey;
            if (cat === 'supplies') {
                catKey = 'cat_supply';
            } else {
                catKey = 'cat_' + cat.replace(/s$/, '');
            }
            h.innerText = t(catKey);
            container.appendChild(h);
            
            const list = document.createElement('div'); list.className = 'item-list';
            unlocked.forEach(item => {
                const btn = document.createElement('button'); btn.className = 'item-btn';
                if(equipped[cat] === item.id) btn.classList.add('active');
                
                let displayPrice = item.price === 0 ? "Free" : `💰${item.price}`;
                btn.innerText = (curLang==='zh'?item.zh:item.en) + `\n${displayPrice}`;
                
                btn.onclick = () => {
                    if (coins < item.price) {
                        alert(curLang==='zh'?"金币不足！":"Not enough coins!");
                        return;
                    }
                    
                    if(cat === 'pets') {
                        if (confirm(t('confirmBuy').replace('{n}', curLang==='zh'?item.zh:item.en).replace('{p}', item.price))) {
                            coins -= item.price;
                            addPet(item.id);
                        }
                    } else if (cat === 'supplies') {
                        coins -= item.price;
                         petFood += item.amount;
                         alert(t('buyFood'));
 updateUI();
                     } else {
                        if (item.price > 0 && !ownedItems[cat][item.id]) {
                            if (confirm(t('confirmBuy').replace('{n}', curLang==='zh'?item.zh:item.en).replace('{p}', item.price))) {
                                coins -= item.price;
                                ownedItems[cat][item.id] = true;
                                equipped[cat] = item.id;
                            }
                        } else {
                            equipped[cat] = item.id;
                        }
                    }
                    renderShop();
                    updateUI();
                    saveGame();
                };
                list.appendChild(btn);
            });
            container.appendChild(list);
        });
    }
	
	window.addEventListener('resize', () => {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		clampPlayer();
		clampWizard();
	});

    function renderPetPanel() {
        const container = document.getElementById('pet-list-container');
        container.innerHTML = '';
        if (petsOwned.length === 0) {
            container.innerHTML = `<p style="text-align:center; color:#888;">${curLang==='zh'?'暂无宠物':'No pets yet.'}</p>`;
            return;
        }
        const list = document.createElement('div');
        list.className = 'item-list';
        petsOwned.forEach(pet => {
            const tmpl = ShopData.pets.find(p => p.id === pet.templateId);
            const card = document.createElement('div');
            card.className = 'item-btn';
            card.style.width = '150px';
            
            const followTxt = pet.active ? t('petHome') : t('petFollow');

            card.innerHTML = `
                <div style="background:${pet.color}; height:8px; border-radius:4px; margin-bottom:5px;"></div>
                ${curLang==='zh'?tmpl.zh:tmpl.en}<br>
                <span style="font-size:0.6rem; color:${pet.hunger < 20 ? 'red' : '#666'}">Hunger: ${Math.floor(pet.hunger)}%</span>
                <div style="display:flex; gap:3px; justify-content:center; margin-top:5px;">
                    <button class="sys-btn" style="padding:4px 8px; font-size:0.6rem" onclick="feedPet(${pet.id})">🍖</button>
                    <button class="sys-btn" style="padding:4px 8px; font-size:0.6rem; background:#4a90e2" onclick="togglePetActive(${pet.id})">${followTxt}</button>
                    <button class="sys-btn" style="padding:4px 8px; font-size:0.6rem; background:#e74c3c" onclick="confirmReleasePet(${pet.id})">🍃</button>
                </div>
            `;
            list.appendChild(card);
        });
        container.appendChild(list);
    }

    function togglePetActive(id) {
        const p = petsOwned.find(pet => pet.id === id);
        if(p) { p.active = !p.active; rebuildPetTrails(); renderPetPanel(); saveGame(); }
    }

    function confirmReleasePet(id) {
        const p = petsOwned.find(pet => pet.id === id);
        if(!p) return;
        const tmpl = ShopData.pets.find(i => i.id === p.templateId);
        const name = curLang === 'zh' ? tmpl.zh : tmpl.en;
        
        const modal = document.getElementById('confirm-modal');
        const text = document.getElementById('confirm-text');
        const yesBtn = document.getElementById('confirm-yes');
        const noBtn = document.getElementById('confirm-no');
        
        text.innerText = t('confirmRelease').replace('{n}', name);
        modal.style.display = 'flex';
        
        yesBtn.onclick = () => {
            petsOwned = petsOwned.filter(pet => pet.id !== id);
            rebuildPetTrails();
            modal.style.display = 'none';
            renderPetPanel();
            updateUI();
            saveGame();
        };
        noBtn.onclick = () => modal.style.display = 'none';
    }

    function feedPet(id) {
        if(petFood > 0) {
            const p = petsOwned.find(pet => pet.id === id);
            if(p) { 
                if(p.hunger >= 100) return;
                p.hunger = Math.min(100, p.hunger + 30); 
                petFood--; 
                updateUI(); 
                renderPetPanel(); 
                saveGame();
            }
        } else { alert("No food left!"); }
    }

    function resetWorld() {
        trees = []; for(let i=0; i<15; i++) trees.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size: 20+Math.random()*15});
        garden = garden.slice(0, flowers); 
    }

    // 自动保存
    function saveGame() {
        const data = {
            coins, flowers, totalFlowers, currentLevel, petFood,
            equipped, ownedItems, petsOwned, nextPetId,
            lang: curLang
        };
        localStorage.setItem('stella_save_v17', JSON.stringify(data));
    }

    function loadGame() {
        const saved = localStorage.getItem('stella_save_v17');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                coins = data.coins || 0;
                flowers = data.flowers || 0;
                totalFlowers = data.totalFlowers || 0;
                currentLevel = data.currentLevel || 1;
                petFood = data.petFood || 10;
                equipped = data.equipped || equipped;
                ownedItems = data.ownedItems || ownedItems;
                petsOwned = data.petsOwned || [];
                nextPetId = data.nextPetId || 1;
                curLang = data.lang || curLang;
                rebuildPetTrails();
            } catch(e) { console.error("Load fail", e); }
        }
    }

    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    repositionWizard(); // 初始随机位置

    document.getElementById('next-level-btn').onclick = goToNextLevel;
    
    document.getElementById('new-game-btn').onclick = () => {
        if (confirm(t('confirmNewGame'))) {
            window.onbeforeunload = null;
            localStorage.removeItem('stella_save_v17');
            localStorage.removeItem('stella_lang');
            coins = 0; flowers = 0; totalFlowers = 0; 
            currentLevel = 1; petFood = 10;
            petsOwned = []; nextPetId = 1;
            ownedItems = { outfits: {"Pink Dress": true}, shoes: {"Sneakers": true}, hair: {"Black Bob": true} };
            equipped = { outfits: "Pink Dress", shoes: "Sneakers", hair: "Black Bob" };
            location.reload();
        }
    };

    document.getElementById('lang-toggle').onclick = () => { 
        curLang=curLang==='zh'?'en':'zh'; 
        localStorage.setItem('stella_lang', curLang);
        updateUI(); 
        if(menuOpen) renderShop(); 
    };

    const wrongRevealInput = document.getElementById('wrong-reveal-input');
    if (wrongRevealInput) {
        wrongRevealInput.value = wrongRevealMs;
        wrongRevealInput.onchange = () => {
            const v = parseInt(wrongRevealInput.value, 10);
            if (!isNaN(v) && v >= 500) {
                wrongRevealMs = v;
                localStorage.setItem('stella_wrong_reveal_ms', wrongRevealMs);
            }
        };
    }

    loadGame();
    resetWorld(); 
	clampPlayer();   // 新增
	clampWizard();   // 新增
    updateUI(); 
    gameLoop();


    setInterval(saveGame, 60000);
    // 绘制灵狐：狐狸特征（尖耳朵、蓬松毛发）
    function drawWhiteFox(cx, cy, pet) {
        const pat = WHITE_FOX_PATTERNS[pet.colorPattern || 0];
        
        ctx.save();
        ctx.translate(cx, cy);

        // 阴影
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.beginPath(); ctx.ellipse(0, 12, 14, 5, 0, 0, Math.PI*2); ctx.fill();
        
        // 尾巴（蓬松，向下弯曲）
        ctx.strokeStyle = pat.body;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(10, 5);
        ctx.quadraticCurveTo(18, 0, 16, -8);
        ctx.quadraticCurveTo(14, -15, 10, -12);
        ctx.stroke();

        // 后腿
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(6, 8, 8, 5, 0.3, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-2, 10, 6, 4, -0.2, 0, Math.PI*2); ctx.fill();

        // 身体（蓬松的毛发）
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI*2); ctx.fill();

        // 胸部（蓬松的毛发）
        ctx.fillStyle = pat.highlight;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI*2); ctx.fill();

        // 头部
        ctx.fillStyle = pat.body;
        ctx.beginPath(); ctx.ellipse(-8, -8, 10, 9, 0, 0, Math.PI*2); ctx.fill();

        // 耳朵（三角形）
        ctx.fillStyle = pat.ear;
        // 左耳
        ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, -22); ctx.lineTo(-10, -16); ctx.closePath(); ctx.fill();
        // 右耳
        ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-2, -23); ctx.lineTo(-2, -15); ctx.closePath(); ctx.fill();

        // 眼睛（温和的椭圆形）
        ctx.fillStyle = '#2d1b0a';
        ctx.beginPath(); ctx.ellipse(-11, -9, 2.5, 3, 0, 0, Math.PI*2); ctx.fill();
        // 瞳孔（竖直）
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(-11, -9, 1, 2.2, 0, 0, Math.PI*2); ctx.fill();
        // 眼睛高光
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-10, -10, 1, 0, Math.PI*2); ctx.fill();

        // 鼻子
        ctx.fillStyle = '#ff9999';
        ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-16, -5); ctx.lineTo(-14, -4); ctx.closePath(); ctx.fill();
        
        ctx.restore();
    }

// 绘制火龙：中国龙特征（正面视图）
    function drawRubyDragon(cx, cy, pet) {
        const pat = RUBY_DRAGON_PATTERNS[pet.colorPattern || 0];
        
        ctx.save();
        ctx.translate(cx, cy);
        
        // 龙头主体 - 更加修长的中国传统龙头造型
        ctx.fillStyle = pat.body;
        ctx.beginPath();
        // 绘制传统龙头的轮廓，更加修长优雅
        ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 龙角 - 中国传统龙角造型
        ctx.fillStyle = pat.horn;
        ctx.beginPath();
        ctx.moveTo(-6, -12);
        ctx.lineTo(-10, -20);
        ctx.lineTo(-2, -18);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(6, -12);
        ctx.lineTo(10, -20);
        ctx.lineTo(2, -18);
        ctx.closePath();
        ctx.fill();
        
        // 龙眼 - 中国传统龙眼
        ctx.fillStyle = pat.eye;
        ctx.beginPath();
        ctx.arc(-4, -2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(4, -2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        // 龙须 - 传统中国龙须
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-2, 2);
        ctx.lineTo(-8, -5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(2, 2);
        ctx.lineTo(8, -5);
        ctx.stroke();
        
        // 龙焰 - 火龙特有的火焰效果
        if (Math.random() < 0.3) { // 偶尔显示火焰效果
            ctx.fillStyle = pat.flame;
            ctx.globalAlpha = 0.7;
            ctx.beginPath();
            ctx.ellipse(0, -5, 3, 2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
        
        ctx.restore();
    }

    window.onbeforeunload = saveGame;

    function rebuildPetTrails() { petTrails = petsOwned.filter(p=>p.active).map(()=>({x:player.x, y:player.y, roamX: 0, roamY: 0})); }
