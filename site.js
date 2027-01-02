/* Coria Games — shared site behaviour
   Theme (system/light/dark), language (EN/ES), and catalog.json rendering. */

(function () {
  "use strict";

  var LANG_KEY = "coriagames_lang";
  var THEME_KEY = "coriagames_theme";
  var DARK_QUERY = "(prefers-color-scheme: dark)";

  var I18N = {
    en: {
      "meta.index.title": "Coria Games — Clean Android Puzzle & Classic Games",
      "meta.index.description": "Independent Android studio crafting fast, clean, offline-friendly puzzle and classic games.",
      "meta.privacy.title": "Privacy Policy — Coria Games",
      "meta.privacy.description": "How Coria Games handles information across its Android games.",
      "meta.terms.title": "Terms of Use — Coria Games",
      "meta.terms.description": "Terms of use for Android games published by Coria Games.",
      "meta.hexsweep.title": "HexSweep: Hex Minesweeper — Coria Games",
      "meta.hexsweep.description": "No-guess Minesweeper with Hex, Classic Square, and Daily Speedruns.",
      "meta.vialsort.title": "VialSort: Alchemy Liquid Sort — Coria Games",
      "meta.vialsort.description": "Sort glowing alchemical liquids. Fair puzzles, mini vials, and daily play.",
      "meta.snapgrid.title": "SnapGrid: 8x8 Block Puzzle — Coria Games",
      "meta.snapgrid.description": "Offline 8x8 block puzzle with Rotate Tokens, Fever Zones, and Daily Boards.",
      "meta.crowngrid.title": "Crown Grid: Queens Logic — Coria Games",
      "meta.crowngrid.description": "Unlimited offline Queens logic puzzle with Auto-X, logic hints, and Daily 8×8.",
      "meta.atlasclue.title": "AtlasClue: World Country Quiz — Coria Games",
      "meta.atlasclue.description": "Offline flag quiz and country deduction with currencies, borders, and trivia.",
      "meta.huerecall.title": "HueRecall: Color Memory Puzzle — Coria Games",
      "meta.huerecall.description": "Offline visual color memory game with rotating grids, decoys, and Daily rounds.",
      "meta.savetheshelf.title": "Save the Shelf: Word Guessing — Coria Games",
      "meta.savetheshelf.description": "Offline cat word puzzle. Solve words from definitions before seven items fall.",

      "nav.games": "Games",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",

      "hero.pill": "Independent Android Studio",
      "hero.title": "Classic games, built clean.",
      "hero.subtitle": "Timeless puzzle and logic games engineered for fast sessions, crisp readability, offline play, and zero account friction.",

      "games.heading": "Our Games",
      "games.empty.title": "First titles in development.",
      "games.empty.body": "Our upcoming Android games are currently in production and will appear here as soon as they launch on Google Play.",
      "games.playCta": "Get on Google Play",
      "games.learnMoreCta": "Learn more",

      "controls.language": "Select language",
      "controls.theme": "Colour theme",
      "theme.system": "System theme",
      "theme.light": "Light theme",
      "theme.dark": "Dark theme",

      "footer.operator": "Coria Games is an independent game label operated by Andrés Pedraza Míguez.",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",

      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: December 11, 2026",
      "privacy.intro": "This Privacy Policy explains how <strong>Coria Games</strong> handles information across all Android applications published under the <code>eu.coriagames.*</code> package namespace.",
      "privacy.s1.title": "1. No Accounts & No Custom Servers",
      "privacy.s1.body": "We do not require account registration and we do not operate backend servers that collect, store, or sell your personal data. Game settings and progress are stored locally on your device (and optionally backed up by Android Auto Backup).",
      "privacy.s2.title": "2. Advertising (Google AdMob) & Consent",
      "privacy.s2.body1": "Our free games display ads provided by <strong>Google AdMob</strong>. Depending on your region (including the EEA and UK) and your consent choices made via Google&rsquo;s User Messaging Platform (UMP), Google may process device identifiers, approximate location, and ad-interaction diagnostics to serve personalized or non-personalized ads and prevent fraud.",
      "privacy.s2.body2": "You can review or withdraw your ad consent at any time inside any Coria Games app via <strong>Settings &rarr; Privacy Options</strong>. Learn more in <a href='https://policies.google.com/technologies/ads' target='_blank' rel='noopener'>Google&rsquo;s Advertising Policy</a>.",
      "privacy.s3.title": "3. In-App Purchases (Google Play Billing)",
      "privacy.s3.body": "Optional one-time purchases (such as “Remove Ads”) are processed entirely by Google Play. Coria Games never receives or stores your payment card or billing details.",
      "privacy.s4.title": "4. Google Play Games Services (Optional)",
      "privacy.s4.body": "If you choose to use Google Play Games Services for leaderboards, achievements, or cloud save snapshots, Google processes your Play Games profile and game progress under <a href='https://policies.google.com/privacy' target='_blank' rel='noopener'>Google&rsquo;s Privacy Policy</a>.",
      "privacy.s5.title": "5. In-House Game Catalog",
      "privacy.s5.body": "Our apps may fetch a static, non-personalized catalog file from <code>https://coriagames.eu/catalog.json</code> to display other Coria Games titles. No personal identifiers are sent in this request.",
      "privacy.s6.title": "6. Children's Privacy",
      "privacy.s6.body": "Our games are designed for general audiences and do not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your country).",
      "privacy.s7.title": "7. Contact",
      "privacy.s7.body": "For privacy inquiries or data requests, email <a href='mailto:hello@coriagames.eu'>hello@coriagames.eu</a>.",

      "terms.title": "Terms of Use",
      "terms.updated": "Last updated: December 11, 2026",
      "terms.intro": "By downloading or playing any Android application published by <strong>Coria Games</strong> (<code>eu.coriagames.*</code>), you agree to these terms.",
      "terms.s1.title": "1. License",
      "terms.s1.body": "We grant you a limited, non-exclusive, non-transferable, revocable license to use our games for personal, non-commercial entertainment.",
      "terms.s2.title": "2. In-App Purchases & Refunds",
      "terms.s2.body": "One-time purchases (such as “Remove Ads”) are billed and managed through Google Play. Refund requests are subject to Google Play’s refund policies.",
      "terms.s3.title": "3. Fair Play",
      "terms.s3.body": "You agree not to reverse-engineer, tamper with, or manipulate scores submitted to Google Play Games leaderboards.",
      "terms.s4.title": "4. Disclaimer",
      "terms.s4.body": "Our games are provided “as is” without warranties of any kind. To the maximum extent permitted by applicable law, Coria Games is not liable for indirect or incidental damages arising from app use.",
      "terms.s5.title": "5. Contact",
      "terms.s5.body": "Questions about these terms? Email <a href='mailto:hello@coriagames.eu'>hello@coriagames.eu</a>.",

      "hexsweep.status": "Available on Google Play",
      "hexsweep.title": "HexSweep: Hex Minesweeper",
      "hexsweep.shortDescription": "No-guess Minesweeper with Hex, Classic Square, and Daily Speedruns.",
      "hexsweep.cta.play": "View on Google Play",
      "hexsweep.screenshots.heading": "Screenshots",
      "hexsweep.screenshots.s1Alt": "HexSweep hexagonal mid-game board with 2.5D tiles and 100% logic-solvable minesweeper puzzles",
      "hexsweep.screenshots.s2Alt": "HexSweep Classic Square board with Safe Radar amber hint ring highlighting a guaranteed safe cell",
      "hexsweep.screenshots.s3Alt": "HexSweep Board Setup and Daily Speedrun sheet with 4 difficulties, personal bests, and 7-day streak",
      "hexsweep.screenshots.s4Alt": "HexSweep Defuse Mine rescue sheet over a triggered hexagonal mine",
      "hexsweep.screenshots.s5Alt": "HexSweep Settings sheet with custom touch controls, Google Play Games, and optional ad-free play",
      "hexsweep.about.heading": "About HexSweep",
      "hexsweep.about.p1": "HexSweep is a no-guess Minesweeper puzzle game with Hexagonal and Classic Square grids.",
      "hexsweep.about.p2": "Every board is built to be solved by pure logic from your very first tap, with zero 50/50 coin flips.",
      "hexsweep.features.heading": "Features",
      "hexsweep.features.f1": "100% logic-solvable boards: enjoy fair puzzles across Easy, Medium, Hard, and Expert difficulties.",
      "hexsweep.features.f2": "Two grid modes: Hexagonal (6 neighbors) and Classic Square (8 neighbors) in one clean experience.",
      "hexsweep.features.f3": "Daily Speedrun: play the same daily board as everyone else, race the clock, and build your streak.",
      "hexsweep.features.f4": "Helpful rescues: defuse a mine once per board to keep your run alive, or use Safe Radar to highlight a guaranteed safe cell.",
      "hexsweep.features.f5": "Play offline anytime with crisp audio, tactile haptics, an optional ad-free upgrade, and Google Play Games leaderboards, achievements, and cloud saves.",

      "vialsort.status": "Closed Testing on Google Play",
      "vialsort.title": "VialSort: Alchemy Liquid Sort",
      "vialsort.shortDescription": "Sort glowing alchemical liquids. Fair puzzles, mini vials, and daily play.",
      "vialsort.cta.play": "View on Google Play",
      "vialsort.screenshots.heading": "Screenshots",
      "vialsort.screenshots.s1Alt": "VialSort core board with glowing alchemical elixirs ready to pour and cork",
      "vialsort.screenshots.s2Alt": "VialSort puzzle featuring hidden mystery layers and 1-unit mini buffer vials",
      "vialsort.screenshots.s3Alt": "VialSort victory sheet showing corked vials and a Gold Par seal",
      "vialsort.screenshots.s4Alt": "VialSort Daily Alchemy board with shared daily seed and streak tracking",
      "vialsort.screenshots.s5Alt": "VialSort board with colorblind-friendly alchemical element symbols enabled",
      "vialsort.about.heading": "About VialSort",
      "vialsort.about.p1": "Pour, separate, and cork glowing elixirs in VialSort, a tactile liquid sorting puzzle crafted for calm, focused play.",
      "vialsort.about.p2": "Every board is guaranteed winnable with clean rules and no guesswork. Plan your pours, beat the target par count to earn Gold Par seals, and unlock new twists as your alchemy campaign progresses.",
      "vialsort.features.heading": "Features",
      "vialsort.features.f1": "Pure liquid sorting: Pour matching top layers into empty space or matching colors until every vial is sealed with a cork.",
      "vialsort.features.f2": "Alchemy Campaign: Progress through handcrafted difficulty tiers featuring mini two-layer vials and hidden mystery layers.",
      "vialsort.features.f3": "Daily Alchemy: Play the same daily board as everyone else, protect your streak, and climb the daily leaderboard.",
      "vialsort.features.f4": "Gold Par mastery: Solve boards within the par pour target to earn Gold Par seals.",
      "vialsort.features.f5": "Colorblind-friendly symbols: Toggle distinct alchemical element symbols inside every liquid band at any time.",
      "vialsort.features.f6": "Play offline anytime with crisp glass audio, tactile haptics, an optional ad-free upgrade, and Google Play Games leaderboards, achievements, and cloud saves.",

      "snapgrid.status": "Closed Testing on Google Play",
      "snapgrid.title": "SnapGrid: 8x8 Block Puzzle",
      "snapgrid.shortDescription": "Offline 8x8 block puzzle with Rotate Tokens, Fever Zones, and Daily Boards.",
      "snapgrid.cta.play": "View on Google Play",
      "snapgrid.screenshots.heading": "Screenshots",
      "snapgrid.screenshots.s1Alt": "SnapGrid 8x8 warm-stone board mid-drag with a floating snap preview above the player's finger",
      "snapgrid.screenshots.s2Alt": "SnapGrid board showing earned Rotate Tokens charged by clearing two or more lines at once",
      "snapgrid.screenshots.s3Alt": "SnapGrid golden 2x2 Fever Zone doubling points on consecutive multi-line clears",
      "snapgrid.screenshots.s4Alt": "SnapGrid Daily Board with a shared daily seed, personal best tracking, and streak strip",
      "snapgrid.screenshots.s5Alt": "SnapGrid clean light-mode offline interface with optional ad-free play",
      "snapgrid.about.heading": "About SnapGrid",
      "snapgrid.about.p1": "SnapGrid is a calm, tactile 8x8 block puzzle designed for thoughtful runs and satisfying line clears. Drag gemstone shapes onto the recessed warm-stone board, line up multi-line combos, and play anywhere offline.",
      "snapgrid.about.p2": "Built around crisp, fair rules and zero clutter, SnapGrid gives you real tactical control with Rotate Tokens earned through combos and a shifting golden 2x2 Fever Zone.",
      "snapgrid.features.heading": "Features",
      "snapgrid.features.f1": "Tactile 8x8 placement: drag pieces smoothly with a floating snap preview above your thumb so every drop lands accurately.",
      "snapgrid.features.f2": "Earned Rotate Tokens: clear two or more lines at once to charge a Rotate Token and spin any tray piece 90 degrees.",
      "snapgrid.features.f3": "Golden 2x2 Fever Zone: clear lines through the shifting golden quadrant to trigger the Fever multiplier on consecutive clears.",
      "snapgrid.features.f4": "Daily Board: play the same seeded board as everyone else each day, chase your personal best, and keep your streak alive.",
      "snapgrid.features.f5": "Google Play Games: compete on two leaderboards (Endless High Score and Daily Board Score) and unlock 12 unique achievements.",
      "snapgrid.features.f6": "Play offline anytime with warm light-mode visuals, subtle wooden snap audio, gentle haptics, reduced-motion support, and an optional ad-free upgrade.",

      "crowngrid.status": "Closed Testing on Google Play",
      "crowngrid.title": "Crown Grid: Queens Logic",
      "crowngrid.shortDescription": "Unlimited offline Queens logic puzzle with Auto-X, logic hints, and Daily 8×8.",
      "crowngrid.cta.play": "View on Google Play",
      "crowngrid.screenshots.heading": "Screenshots",
      "crowngrid.screenshots.s1Alt": "Crown Grid 8×8 pastel region board mid-solve with placed crowns and X marks",
      "crowngrid.screenshots.s2Alt": "Crown Grid unlimited offline board sizes from 6×6 to 9×9",
      "crowngrid.screenshots.s3Alt": "Crown Grid Logic Region Hint highlighting the constrained region and explaining the next move",
      "crowngrid.screenshots.s4Alt": "Crown Grid Daily 8×8 Crown board with shared seed, timer, and streak tracking",
      "crowngrid.screenshots.s5Alt": "Crown Grid drag-to-mark X controls and optional Auto-X toggle",
      "crowngrid.about.heading": "About Crown Grid",
      "crowngrid.about.p1": "Crown Grid is an unlimited offline Queens logic puzzle crafted for pure deduction and calm focus. Every board guarantees one unique solution with zero guessing required.",
      "crowngrid.about.p2": "Place exactly one crown in every row, every column, and every colored region with no crowns touching, not even diagonally. Play completely offline with no energy meters or daily paywalls.",
      "crowngrid.features.heading": "Features",
      "crowngrid.features.f1": "Unlimited 6×6 to 9×9 boards: practice quickly on 6×6 or challenge your mind on dense 9×9 grids with guaranteed unique solutions.",
      "crowngrid.features.f2": "Smart drag-to-mark X and Auto-X: sweep across cells to place X marks effortlessly, or toggle Auto-X to eliminate blocked squares around every crown automatically.",
      "crowngrid.features.f3": "Logic Region Hints and Check Mistakes: highlight the exact constrained row, column, or region behind the next deduction and spot misplaced crowns without spoiling the board.",
      "crowngrid.features.f4": "Daily 8×8 Crown: take on the same daily puzzle as everyone else, race the clock, build your streak, and share spoiler-free results.",
      "crowngrid.features.f5": "Google Play Games: compete across 4 leaderboards and unlock 12 achievements.",
      "crowngrid.features.f6": "Editorial daylight visuals: warm ivory canvas, tactile pastel tiles, optional colorblind region emblems, gentle haptics, and an optional ad-free upgrade.",

      "atlasclue.status": "Closed Testing on Google Play",
      "atlasclue.title": "AtlasClue: World Country Quiz",
      "atlasclue.shortDescription": "Offline flag quiz and country deduction with currencies, borders, and trivia.",
      "atlasclue.cta.play": "View on Google Play",
      "atlasclue.screenshots.heading": "Screenshots",
      "atlasclue.screenshots.s1Alt": "AtlasClue Mystery Dossier board showing a partially revealed flag, compass bearing, and distance",
      "atlasclue.screenshots.s2Alt": "AtlasClue 60-second World Trivia Blitz round covering flags, currencies, capitals, and borders",
      "atlasclue.screenshots.s3Alt": "AtlasClue guess feedback showing shared region, currency, language, and border clue badges",
      "atlasclue.screenshots.s4Alt": "AtlasClue Daily Mystery streak tracker and World Passport collection across 194 countries",
      "atlasclue.screenshots.s5Alt": "AtlasClue offline bilingual interface in English and Spanish with daylight atlas visuals",
      "atlasclue.about.heading": "About AtlasClue",
      "atlasclue.about.p1": "AtlasClue is an offline flag quiz and country deduction game combining dossier logic with rapid-fire world geography trivia. Deduce any of 194 sovereign countries with zero internet connection required.",
      "atlasclue.about.p2": "Uncover flag panels, read compass bearings and distance clues, and compare shared regions, currencies, languages, and borders—or race the clock in 60-second mixed trivia rounds.",
      "atlasclue.features.heading": "Features",
      "atlasclue.features.f1": "Mystery Dossier (Daily and Endless): identify the hidden country in 6 guesses using instant accent-insensitive search, flag reveals, compass bearings, distance, and shared attribute badges.",
      "atlasclue.features.f2": "60s World Trivia Blitz: race through 4-choice rounds on flags, currencies, capitals, shared borders, and landlocked nations with smart same-region choices and streak multipliers.",
      "atlasclue.features.f3": "Daily Mystery Country: solve the same daily country as everyone else, race your fastest solve time, track your 7-day streak, and share spoiler-free results.",
      "atlasclue.features.f4": "World Passport Collection: stamp every solved country out of 194 sovereign states, browse crisp flags by continent, and review your guess distribution.",
      "atlasclue.features.f5": "Google Play Games: compete across 4 leaderboards, unlock 12 achievements, and sync your World Passport progress across devices.",
      "atlasclue.features.f6": "100% offline and bilingual: daylight maritime atlas visuals, tactile haptics, English and Spanish support, open-source credits for mledoze/countries and lipis/flag-icons, and an optional ad-free upgrade.",

      "huerecall.status": "Closed Testing on Google Play",
      "huerecall.title": "HueRecall: Color Memory Puzzle",
      "huerecall.shortDescription": "Offline visual color memory game with rotating grids, decoys, and Daily rounds.",
      "huerecall.cta.play": "View on Google Play",
      "huerecall.screenshots.heading": "Screenshots",
      "huerecall.screenshots.s1Alt": "HueRecall 5×5 multi-color mosaic illuminated during the memorization countdown",
      "huerecall.screenshots.s2Alt": "HueRecall grid after fading to white as Coral and Teal tiles bloom back into place",
      "huerecall.screenshots.s3Alt": "HueRecall 90-degree board rotation twist indicator mid-round",
      "huerecall.screenshots.s4Alt": "HueRecall Daily 10-Round Recall Gauntlet with shared rounds, streak strip, and spoiler-free sharing",
      "huerecall.screenshots.s5Alt": "HueRecall clean light-mode board with colorblind-friendly geometric emblems on every tile",
      "huerecall.about.heading": "About HueRecall",
      "huerecall.about.p1": "HueRecall is a calm, tactile visual color memory puzzle built for pure spatial focus with zero math. Watch a glowing mosaic illuminate across a crisp square grid, let every tile fade to blank white, and paint each hue back from memory.",
      "huerecall.about.p2": "Start on focused 3×3 warmups and climb up to demanding 6×6 mosaics as escalating twists test your mental rotation and attention.",
      "huerecall.features.heading": "Features",
      "huerecall.features.f1": "Multi-color targeted recall: track up to four distinct hues (Coral, Teal, Amber, and Indigo) at the same time instead of a single color.",
      "huerecall.features.f2": "Escalating board twists: ignore Slate Cross decoys, follow smooth 90-degree post-fade board turns, and memorize two-wave flashes.",
      "huerecall.features.f3": "Daily 10-Round Recall Gauntlet: play the exact same daily rounds as everyone else, protect your 7-day streak, and share spoiler-free mosaic results.",
      "huerecall.features.f4": "Colorblind-friendly by design: every hue pairs with a crisp geometric emblem (Circle, Diamond, Triangle, Square, and Cross) for clear visual parity.",
      "huerecall.features.f5": "Google Play Games: compete across 3 leaderboards, unlock 14 achievements, and sync your progress across devices.",
      "huerecall.features.f6": "100% offline with tactile polish: ceramic tiles, gentle pentatonic audio cues, responsive haptics, optional Flash Peek and Restore Heart perks, and an optional upgrade removing banners and between-game ads.",

      "savetheshelf.status": "Closed Testing on Google Play",
      "savetheshelf.title": "Save the Shelf: Word Guessing",
      "savetheshelf.shortDescription": "Offline cat word puzzle. Solve words from definitions before seven items fall.",
      "savetheshelf.cta.play": "View on Google Play",
      "savetheshelf.challenge.pill": "Friend Challenge",
      "savetheshelf.challenge.title": "You've been challenged to Save the Shelf!",
      "savetheshelf.challenge.body": "Open this link on an Android device with Save the Shelf installed to play the secret word, or visit Google Play to install it once available.",
      "savetheshelf.challenge.cta": "View on Google Play",
      "savetheshelf.challenge.dismiss": "Dismiss",
      "savetheshelf.screenshots.heading": "Screenshots",
      "savetheshelf.screenshots.s1Alt": "Jacinta the tortoiseshell cat watching seven household items on an oak shelf during a word puzzle round",
      "savetheshelf.screenshots.s2Alt": "Endless Streak multiplier and three-clean-solve shelf repair progress in Save the Shelf",
      "savetheshelf.screenshots.s3Alt": "Challenge a Friend custom secret word link composer with an optional clue and no account required",
      "savetheshelf.screenshots.s4Alt": "Daily 5-Word Gauntlet with shared daily words, streak tracking, and spoiler-free result sharing",
      "savetheshelf.screenshots.s5Alt": "Bilingual English and Spanish offline word pack toggle with full Ñ and accent support",
      "savetheshelf.about.heading": "About Save the Shelf",
      "savetheshelf.about.p1": "Save the Shelf is a tactile offline cat word puzzle where every wrong letter sends another household treasure flying. Jacinta the tortoiseshell cat is perched beside seven items on a warm oak shelf: your coffee mug, cactus pot, Wi-Fi router, porcelain frog, retro lamp, snow globe, and goldfish bowl.",
      "savetheshelf.about.p2": "Read the part of speech and dictionary definition right on screen, tap letters to reveal the hidden word, and pick up new bilingual vocabulary after each round.",
      "savetheshelf.features.heading": "Features",
      "savetheshelf.features.f1": "Endless Streak and shelf repair: build score multipliers and solve three words in a row without misses to restore a broken shelf item.",
      "savetheshelf.features.f2": "Daily 5-Word Gauntlet: five fresh words every day, identical for everyone, with streak tracking and spoiler-free result sharing.",
      "savetheshelf.features.f3": "Challenge a Friend: create a shareable link with your own secret word and an optional clue, with zero account needed.",
      "savetheshelf.features.f4": "English and Spanish offline packs: switch anytime between English and Spanish dictionaries with full support for Ñ and Spanish accents.",
      "savetheshelf.features.f5": "Helpful optional tools and tactile feedback: use Vowel Scan for a hint, Glue It Back once per Endless run, plus handcrafted audio, haptics, and Google Play Games leaderboards and achievements.",
      "savetheshelf.features.f6": "Play anywhere with a fair ad-free option: quick offline sessions with a one-time Remove Ads purchase that removes banners and between-game ads while keeping optional reward videos available."
    },

    es: {
      "meta.index.title": "Coria Games — Juegos clásicos y de ingenio para Android",
      "meta.index.description": "Estudio Android independiente que crea juegos de ingenio y clásicos rápidos, cuidados y jugables sin conexión.",
      "meta.privacy.title": "Política de Privacidad — Coria Games",
      "meta.privacy.description": "Cómo trata Coria Games la información en sus juegos para Android.",
      "meta.terms.title": "Condiciones de Uso — Coria Games",
      "meta.terms.description": "Condiciones de uso de los juegos para Android publicados por Coria Games.",
      "meta.hexsweep.title": "HexSweep: Buscaminas hexagonal — Coria Games",
      "meta.hexsweep.description": "Buscaminas sin azar con tableros hexagonal y clásico y reto diario.",
      "meta.vialsort.title": "VialSort: Ordena líquidos — Coria Games",
      "meta.vialsort.description": "Ordena líquidos brillantes en tubos puros. Puzles justos y reto diario.",
      "meta.snapgrid.title": "SnapGrid: Bloques 8x8 — Coria Games",
      "meta.snapgrid.description": "Juego de bloques 8x8 sin conexión con giros, zona dorada y reto diario.",
      "meta.crowngrid.title": "Crown Grid: Reinas y lógica — Coria Games",
      "meta.crowngrid.description": "Puzle de reinas y coronas sin conexión con Auto-X, pistas y reto diario 8×8.",
      "meta.atlasclue.title": "AtlasClue: Países y banderas — Coria Games",
      "meta.atlasclue.description": "Adivina el país sin internet con banderas, monedas, fronteras y trivia mundial.",
      "meta.huerecall.title": "HueRecall: Memoria de colores — Coria Games",
      "meta.huerecall.description": "Juego de memoria visual sin internet con colores, giros de 90° y reto diario.",
      "meta.savetheshelf.title": "Que no Caiga: Adivina palabras — Coria Games",
      "meta.savetheshelf.description": "Adivina palabras por su definición y salva los siete objetos de la balda.",

      "nav.games": "Juegos",
      "nav.privacy": "Privacidad",
      "nav.terms": "Condiciones",

      "hero.pill": "Estudio Android independiente",
      "hero.title": "Juegos clásicos, bien hechos.",
      "hero.subtitle": "Juegos de ingenio y lógica de siempre, pensados para partidas rápidas, una lectura nítida, jugar sin conexión y cero fricción con inicios de sesión.",

      "games.heading": "Nuestros juegos",
      "games.empty.title": "Primeros títulos en desarrollo.",
      "games.empty.body": "Nuestros próximos juegos para Android están en producción y aparecerán aquí en cuanto se publiquen en Google Play.",
      "games.playCta": "Descargar en Google Play",
      "games.learnMoreCta": "Más información",

      "controls.language": "Seleccionar idioma",
      "controls.theme": "Tema de color",
      "theme.system": "Tema del sistema",
      "theme.light": "Tema claro",
      "theme.dark": "Tema oscuro",

      "footer.operator": "Coria Games es un sello independiente de videojuegos operado por Andrés Pedraza Míguez.",
      "footer.privacy": "Política de Privacidad",
      "footer.terms": "Condiciones de Uso",

      "privacy.title": "Política de Privacidad",
      "privacy.updated": "Última actualización: 11 de diciembre de 2026",
      "privacy.intro": "Esta Política de Privacidad explica cómo <strong>Coria Games</strong> trata la información en todas las aplicaciones de Android publicadas bajo el espacio de nombres <code>eu.coriagames.*</code>.",
      "privacy.s1.title": "1. Sin cuentas y sin servidores propios",
      "privacy.s1.body": "No exigimos crear una cuenta ni mantenemos servidores que recopilen, almacenen o vendan tus datos personales. Los ajustes y el progreso del juego se guardan en tu dispositivo (y, opcionalmente, en la copia de seguridad de Android Auto Backup).",
      "privacy.s2.title": "2. Publicidad (Google AdMob) y consentimiento",
      "privacy.s2.body1": "Nuestros juegos gratuitos muestran anuncios de <strong>Google AdMob</strong>. Según tu región (incluidos el EEE y el Reino Unido) y tus decisiones de consentimiento en la Plataforma de Mensajes para Usuarios (UMP) de Google, Google puede tratar identificadores del dispositivo, ubicación aproximada y diagnósticos de interacción con los anuncios para mostrar anuncios personalizados o no personalizados y prevenir el fraude.",
      "privacy.s2.body2": "Puedes revisar o retirar tu consentimiento publicitario en cualquier momento desde cualquier juego de Coria Games en <strong>Ajustes &rarr; Opciones de privacidad</strong>. Más información en la <a href='https://policies.google.com/technologies/ads' target='_blank' rel='noopener'>Política de Publicidad de Google</a>.",
      "privacy.s3.title": "3. Compras integradas (Google Play Billing)",
      "privacy.s3.body": "Las compras únicas opcionales (como «Quitar anuncios») se procesan íntegramente a través de Google Play. Coria Games nunca recibe ni almacena los datos de tu tarjeta de pago o de facturación.",
      "privacy.s4.title": "4. Google Play Games Services (opcional)",
      "privacy.s4.body": "Si decides usar Google Play Games Services para clasificaciones, logros o partidas guardadas en la nube, Google tratará tu perfil de Play Games y tu progreso de juego conforme a la <a href='https://policies.google.com/privacy' target='_blank' rel='noopener'>Política de Privacidad de Google</a>.",
      "privacy.s5.title": "5. Catálogo de juegos interno",
      "privacy.s5.body": "Nuestras apps pueden descargar un catálogo estático y no personalizado desde <code>https://coriagames.eu/catalog.json</code> para mostrar otros títulos de Coria Games. Esa petición no envía ningún identificador personal.",
      "privacy.s6.title": "6. Privacidad de menores",
      "privacy.s6.body": "Nuestros juegos están pensados para un público general y no recopilan conscientemente información personal de menores de 13 años (o de la edad de consentimiento digital aplicable en tu país).",
      "privacy.s7.title": "7. Contacto",
      "privacy.s7.body": "Para consultas de privacidad o solicitudes sobre tus datos, escribe a <a href='mailto:hello@coriagames.eu'>hello@coriagames.eu</a>.",

      "terms.title": "Condiciones de Uso",
      "terms.updated": "Última actualización: 11 de diciembre de 2026",
      "terms.intro": "Al descargar o jugar a cualquier aplicación de Android publicada por <strong>Coria Games</strong> (<code>eu.coriagames.*</code>), aceptas estas condiciones.",
      "terms.s1.title": "1. Licencia",
      "terms.s1.body": "Te concedemos una licencia limitada, no exclusiva, intransferible y revocable para usar nuestros juegos con fines de entretenimiento personal y no comercial.",
      "terms.s2.title": "2. Compras integradas y reembolsos",
      "terms.s2.body": "Las compras únicas (como «Quitar anuncios») se facturan y gestionan a través de Google Play. Las solicitudes de reembolso se rigen por las políticas de reembolso de Google Play.",
      "terms.s3.title": "3. Juego limpio",
      "terms.s3.body": "Te comprometes a no aplicar ingeniería inversa, manipular ni alterar las puntuaciones enviadas a las clasificaciones de Google Play Games.",
      "terms.s4.title": "4. Exención de responsabilidad",
      "terms.s4.body": "Nuestros juegos se ofrecen «tal cual», sin garantías de ningún tipo. En la máxima medida permitida por la ley aplicable, Coria Games no se hace responsable de daños indirectos o incidentales derivados del uso de las apps.",
      "terms.s5.title": "5. Contacto",
      "terms.s5.body": "¿Tienes dudas sobre estas condiciones? Escribe a <a href='mailto:hello@coriagames.eu'>hello@coriagames.eu</a>.",

      "hexsweep.status": "Disponible en Google Play",
      "hexsweep.title": "HexSweep: Buscaminas hexagonal",
      "hexsweep.shortDescription": "Buscaminas sin azar con tableros hexagonal y clásico y reto diario.",
      "hexsweep.cta.play": "Ver en Google Play",
      "hexsweep.screenshots.heading": "Capturas de pantalla",
      "hexsweep.screenshots.s1Alt": "Tablero hexagonal de HexSweep con casillas en relieve y puzles de buscaminas 100 % deducibles",
      "hexsweep.screenshots.s2Alt": "Tablero cuadrado clásico de HexSweep con el radar seguro señalando una casilla deducible",
      "hexsweep.screenshots.s3Alt": "Panel de configuración de tablero y Reto diario de HexSweep con 4 dificultades y racha de 7 días",
      "hexsweep.screenshots.s4Alt": "Panel de Desactivar mina en HexSweep para salvar la partida tras tocar una mina",
      "hexsweep.screenshots.s5Alt": "Panel de ajustes de HexSweep con controles táctiles, Google Play Games y opción sin anuncios",
      "hexsweep.about.heading": "Sobre HexSweep",
      "hexsweep.about.p1": "HexSweep es un buscaminas de lógica pura con tableros hexagonal y clásico.",
      "hexsweep.about.p2": "Cada tablero se resuelve por pura lógica desde el primer toque, sin lanzamientos al 50/50 ni depender de la suerte.",
      "hexsweep.features.heading": "Características",
      "hexsweep.features.f1": "Tableros 100 % deducibles: disfruta de partidas justas en cuatro dificultades, de Fácil a Experto.",
      "hexsweep.features.f2": "Dos modos de cuadrícula: hexagonal (6 vecinos) y cuadrada clásica (8 vecinos) en una experiencia limpia.",
      "hexsweep.features.f3": "Reto diario: juega el mismo tablero que el resto del mundo, mejora tu tiempo y mantén tu racha.",
      "hexsweep.features.f4": "Ayudas opcionales: desactiva una mina una vez por partida para seguir jugando o usa el radar seguro para revelar una casilla deducible.",
      "hexsweep.features.f5": "Juega sin conexión cuando quieras, con sonido nítido, respuesta táctil, opción sin anuncios y marcadores, logros y guardado en la nube de Google Play Games.",

      "vialsort.status": "Prueba cerrada en Google Play",
      "vialsort.title": "VialSort: Ordena líquidos",
      "vialsort.shortDescription": "Ordena líquidos brillantes en tubos puros. Puzles justos y reto diario.",
      "vialsort.cta.play": "Ver en Google Play",
      "vialsort.screenshots.heading": "Capturas de pantalla",
      "vialsort.screenshots.s1Alt": "Tablero principal de VialSort con elixires brillantes listos para verter y sellar",
      "vialsort.screenshots.s2Alt": "Puzle de VialSort con capas ocultas misteriosas y mini tubos de reserva",
      "vialsort.screenshots.s3Alt": "Panel de victoria de VialSort con tubos sellados y un sello par dorado",
      "vialsort.screenshots.s4Alt": "Tablero de Alquimia diaria de VialSort con semilla compartida y racha",
      "vialsort.screenshots.s5Alt": "Tablero de VialSort con símbolos alquímicos para daltonismo activados",
      "vialsort.about.heading": "Sobre VialSort",
      "vialsort.about.p1": "Vierte, separa y sella elixires brillantes en VialSort, un juego de ordenación líquida táctil pensado para partidas tranquilas y precisas.",
      "vialsort.about.p2": "Cada tablero tiene solución garantizada, con reglas claras y 100 % deducible. Planifica tus vertidos, supera el objetivo par para conseguir sellos par dorado y descubre nuevas mecánicas a medida que avanzas en la campaña alquímica.",
      "vialsort.features.heading": "Características",
      "vialsort.features.f1": "Ordenación pura de líquidos: vierte capas superiores del mismo color en tubos vacíos o sobre colores iguales hasta sellar cada tubo con su corcho.",
      "vialsort.features.f2": "Campaña alquímica: avanza por niveles progresivos con mini tubos de dos capas y franjas ocultas misteriosas.",
      "vialsort.features.f3": "Alquimia diaria: juega el mismo tablero diario que el resto del mundo, mantén tu racha y compite en el marcador diario.",
      "vialsort.features.f4": "Maestría par dorado: resuelve cada tablero dentro del número objetivo de vertidos para ganar sellos par dorado.",
      "vialsort.features.f5": "Símbolos para daltonismo: activa en cualquier momento símbolos alquímicos únicos en cada franja de líquido.",
      "vialsort.features.f6": "Juega sin conexión cuando quieras, con sonido de cristal, respuesta táctil, opción sin anuncios y marcadores, logros y guardado en la nube de Google Play Games.",

      "snapgrid.status": "Prueba cerrada en Google Play",
      "snapgrid.title": "SnapGrid: Bloques 8x8",
      "snapgrid.shortDescription": "Juego de bloques 8x8 sin conexión con giros, zona dorada y reto diario.",
      "snapgrid.cta.play": "Ver en Google Play",
      "snapgrid.screenshots.heading": "Capturas de pantalla",
      "snapgrid.screenshots.s1Alt": "Tablero 8x8 de SnapGrid de piedra clara con vista previa flotante al arrastrar una pieza",
      "snapgrid.screenshots.s2Alt": "Tablero de SnapGrid con fichas de giro ganadas al completar dos o más líneas a la vez",
      "snapgrid.screenshots.s3Alt": "Zona dorada 2x2 de SnapGrid duplicando la puntuación en combos consecutivos",
      "snapgrid.screenshots.s4Alt": "Tablero diario de SnapGrid con semilla compartida, récord personal y racha diaria",
      "snapgrid.screenshots.s5Alt": "Interfaz limpia y clara de SnapGrid sin conexión con opción sin anuncios",
      "snapgrid.about.heading": "Sobre SnapGrid",
      "snapgrid.about.p1": "SnapGrid es un juego de bloques en tablero 8x8, cálido y táctil, pensado para partidas tranquilas y combos muy satisfactorios. Arrastra las piezas sobre la piedra clara, completa varias líneas a la vez y juega sin conexión en cualquier momento.",
      "snapgrid.about.p2": "Con reglas claras y sin distracciones, SnapGrid añade control táctico real con fichas de giro ganadas con combos y una zona dorada 2x2 móvil.",
      "snapgrid.features.heading": "Características",
      "snapgrid.features.f1": "Tablero 8x8 táctil: arrastra cada pieza con una vista previa flotante por encima del dedo para colocarla con precisión.",
      "snapgrid.features.f2": "Fichas de giro ganadas con combos: completa dos o más líneas a la vez para ganar una ficha y girar cualquier pieza 90 grados.",
      "snapgrid.features.f3": "Zona dorada 2x2: completa líneas que crucen el cuadrante dorado móvil para activar el multiplicador dorado en jugadas seguidas.",
      "snapgrid.features.f4": "Tablero diario compartido: disfruta cada día del mismo tablero que todo el mundo, supera tu récord personal y mantén tu racha.",
      "snapgrid.features.f5": "Google Play Games: compite en dos marcadores (Mejor puntuación y Reto diario) y desbloquea 12 logros únicos.",
      "snapgrid.features.f6": "Juega sin conexión cuando quieras, con diseño cálido en modo claro, sonido nítido de encaje, vibración suave, movimiento reducido y opción sin anuncios.",

      "crowngrid.status": "Prueba cerrada en Google Play",
      "crowngrid.title": "Crown Grid: Reinas y lógica",
      "crowngrid.shortDescription": "Puzle de reinas y coronas sin conexión con Auto-X, pistas y reto diario 8×8.",
      "crowngrid.cta.play": "Ver en Google Play",
      "crowngrid.screenshots.heading": "Capturas de pantalla",
      "crowngrid.screenshots.s1Alt": "Tablero 8×8 de Crown Grid con regiones pastel, coronas colocadas y marcas X",
      "crowngrid.screenshots.s2Alt": "Tableros ilimitados de Crown Grid sin conexión de 6×6 a 9×9",
      "crowngrid.screenshots.s3Alt": "Pista lógica de región en Crown Grid resaltando la zona clave del siguiente movimiento",
      "crowngrid.screenshots.s4Alt": "Corona diaria 8×8 de Crown Grid con semilla compartida, cronómetro y racha",
      "crowngrid.screenshots.s5Alt": "Controles para arrastrar y marcar X y opción Auto-X en Crown Grid",
      "crowngrid.about.heading": "Sobre Crown Grid",
      "crowngrid.about.p1": "Crown Grid es un juego de reinas y lógica ilimitado y sin conexión diseñado para disfrutar de deducción pura y concentración serena. Cada tablero garantiza una única solución, con 100 % lógica y sin azar.",
      "crowngrid.about.p2": "Coloca exactamente una corona en cada fila, cada columna y cada región de color sin que se toquen, ni siquiera en diagonal. Juega sin conexión, sin barras de energía y sin muros de pago diarios.",
      "crowngrid.features.heading": "Características",
      "crowngrid.features.f1": "Tableros ilimitados de 6×6 a 9×9: empieza con partidas rápidas en 6×6 o pon a prueba tu mente en exigentes cuadrículas de 9×9 con solución única garantizada.",
      "crowngrid.features.f2": "Arrastra para marcar X y Auto-X: desliza sobre las casillas para colocar marcas X sin esfuerzo o activa Auto-X para descartar automáticamente las casillas bloqueadas alrededor de cada corona.",
      "crowngrid.features.f3": "Pistas lógicas de región y revisar errores: resalta la fila, columna o región clave de la siguiente deducción y detecta coronas mal colocadas sin destripar la solución.",
      "crowngrid.features.f4": "Corona diaria 8×8: enfréntate al mismo reto diario que todo el mundo, mejora tu tiempo, mantén tu racha y comparte tus resultados sin destripes.",
      "crowngrid.features.f5": "Google Play Games: compite en 4 marcadores y desbloquea 12 logros.",
      "crowngrid.features.f6": "Estética editorial cálida: fondo marfil suave, casillas táctiles en tonos pastel, emblemas geométricos opcionales por región, respuesta táctil delicada y compra opcional sin anuncios.",

      "atlasclue.status": "Prueba cerrada en Google Play",
      "atlasclue.title": "AtlasClue: Países y banderas",
      "atlasclue.shortDescription": "Adivina el país sin internet con banderas, monedas, fronteras y trivia mundial.",
      "atlasclue.cta.play": "Ver en Google Play",
      "atlasclue.screenshots.heading": "Capturas de pantalla",
      "atlasclue.screenshots.s1Alt": "Tablero del Expediente misterioso de AtlasClue con bandera parcial, rumbo de brújula y distancia",
      "atlasclue.screenshots.s2Alt": "Ronda de Trivia mundial de 60 segundos en AtlasClue sobre banderas, monedas, capitales y fronteras",
      "atlasclue.screenshots.s3Alt": "Pistas por intento en AtlasClue con rasgos compartidos de región, moneda, idioma y fronteras",
      "atlasclue.screenshots.s4Alt": "Racha del Misterio diario y Pasaporte mundial de AtlasClue con 194 países",
      "atlasclue.screenshots.s5Alt": "Interfaz bilingüe sin conexión de AtlasClue en español e inglés con estilo de atlas marítimo",
      "atlasclue.about.heading": "Sobre AtlasClue",
      "atlasclue.about.p1": "AtlasClue es un juego de banderas sin internet para adivinar el país combinando deducción geográfica con partidas rápidas de trivia de geografía mundial. Descubre cualquiera de los 194 países soberanos sin necesitar conexión.",
      "atlasclue.about.p2": "Descubre paneles de bandera, sigue el rumbo y la distancia de la brújula y compara región, moneda, idioma y fronteras, o compite contra el reloj en rondas de trivia de 60 segundos.",
      "atlasclue.features.heading": "Características",
      "atlasclue.features.f1": "Expediente misterioso (Diario y Modo libre): identifica el país oculto en 6 intentos con un buscador rápido que ignora tildes, paneles de bandera, brújula, distancia y etiquetas de rasgos compartidos.",
      "atlasclue.features.f2": "Trivia mundial de 60 s: compite en rondas de 4 opciones sobre banderas, monedas, capitales, fronteras y países sin salida al mar con opciones de la misma región y multiplicadores de racha.",
      "atlasclue.features.f3": "Misterio diario: resuelve el mismo país diario que el resto del mundo, mejora tu tiempo, mantén tu racha de 7 días y comparte tus resultados sin destripes.",
      "atlasclue.features.f4": "Pasaporte mundial: sella cada país resuelto de los 194 estados soberanos, explora banderas nítidas por continente y consulta tu distribución de intentos.",
      "atlasclue.features.f5": "Google Play Games: compite en 4 marcadores, desbloquea 12 logros y sincroniza tu Pasaporte mundial entre dispositivos.",
      "atlasclue.features.f6": "100 % sin conexión y bilingüe: atlas marítimo luminoso, respuesta táctil cuidada, español e inglés, créditos de código abierto para mledoze/countries y lipis/flag-icons, y compra opcional sin anuncios.",

      "huerecall.status": "Prueba cerrada en Google Play",
      "huerecall.title": "HueRecall: Memoria de colores",
      "huerecall.shortDescription": "Juego de memoria visual sin internet con colores, giros de 90° y reto diario.",
      "huerecall.cta.play": "Ver en Google Play",
      "huerecall.screenshots.heading": "Capturas de pantalla",
      "huerecall.screenshots.s1Alt": "Mosaico multicolor de 5×5 en HueRecall iluminado durante la cuenta atrás de memorización",
      "huerecall.screenshots.s2Alt": "Tablero de HueRecall tras pasar a blanco mientras vuelven a brillar las fichas Coral y Turquesa",
      "huerecall.screenshots.s3Alt": "Indicador de giro de tablero de 90 grados en mitad de una ronda de HueRecall",
      "huerecall.screenshots.s4Alt": "Reto diario de 10 rondas de HueRecall con rondas compartidas, racha y resultado sin destripes",
      "huerecall.screenshots.s5Alt": "Tablero luminoso de HueRecall con emblemas geométricos para daltonismo en cada ficha",
      "huerecall.about.heading": "Sobre HueRecall",
      "huerecall.about.p1": "HueRecall es un puzle táctil de memoria visual y colores creado para entrenar la atención espacial sin matemáticas. Observa cómo se ilumina un mosaico sobre una cuadrícula clara, deja que todas las fichas pasen a blanco y vuelve a pintar cada color de memoria.",
      "huerecall.about.p2": "Empieza en tableros iniciales de 3×3 y avanza hasta exigentes mosaicos de 6×6 mientras nuevos giros ponen a prueba tu rotación mental y concentración.",
      "huerecall.features.heading": "Características",
      "huerecall.features.f1": "Recuerdo multicolor: memoriza hasta cuatro tonos distintos a la vez (Coral, Turquesa, Ámbar e Índigo) en lugar de un único color.",
      "huerecall.features.f2": "Giros progresivos de tablero: ignora los señuelos gris pizarra con cruz, sigue giros de 90 grados tras desaparecer los colores y retiene destellos en dos oleadas.",
      "huerecall.features.f3": "Reto diario de 10 rondas: juega exactamente las mismas rondas diarias que el resto del mundo, mantén tu racha de 7 días y comparte tu mosaico sin destripes.",
      "huerecall.features.f4": "Accesible desde el diseño: cada color incluye un emblema geométrico claro (círculo, rombo, triángulo, cuadrado y cruz) para distinguir todo de un vistazo.",
      "huerecall.features.f5": "Google Play Games: compite en 3 marcadores, desbloquea 14 logros y sincroniza tu progreso entre dispositivos.",
      "huerecall.features.f6": "100 % sin conexión y cuidado al detalle: fichas cerámicas, notas pentatónicas suaves, respuesta táctil, ayudas opcionales de vista rápida o recuperar vida y compra única para quitar banners y anuncios entre partidas.",

      "savetheshelf.status": "Prueba cerrada en Google Play",
      "savetheshelf.title": "Que no Caiga: Adivina palabras",
      "savetheshelf.shortDescription": "Adivina palabras por su definición y salva los siete objetos de la balda.",
      "savetheshelf.cta.play": "Ver en Google Play",
      "savetheshelf.challenge.pill": "Reto entre amigos",
      "savetheshelf.challenge.title": "¡Te han retado en Que no Caiga!",
      "savetheshelf.challenge.body": "Abre este enlace en un móvil Android con Que no Caiga instalado para adivinar la palabra secreta, o visita Google Play para instalarlo cuando esté disponible.",
      "savetheshelf.challenge.cta": "Ver en Google Play",
      "savetheshelf.challenge.dismiss": "Cerrar",
      "savetheshelf.screenshots.heading": "Capturas de pantalla",
      "savetheshelf.screenshots.s1Alt": "La gata Jacinta vigilando siete objetos sobre una balda de roble durante una partida de Que no Caiga",
      "savetheshelf.screenshots.s2Alt": "Multiplicador de racha en Modo libre y progreso para reparar un objeto tras tres palabras sin fallos",
      "savetheshelf.screenshots.s3Alt": "Creador de enlaces de Reto entre amigos con palabra secreta y pista opcional, sin registro",
      "savetheshelf.screenshots.s4Alt": "Reto diario de 5 palabras iguales para todos, con racha diaria y resultados sin destripes",
      "savetheshelf.screenshots.s5Alt": "Selector de diccionarios bilingües sin conexión en español e inglés con soporte para la Ñ y las tildes",
      "savetheshelf.about.heading": "Sobre Que no Caiga",
      "savetheshelf.about.p1": "Que no Caiga es un puzle de palabras con gato y sin conexión donde cada letra fallada tira otro objeto de la estantería. La gata Jacinta vigila siete objetos sobre una balda de roble: la taza de café, la maceta de cactus, el router wifi, la rana de porcelana, la lámpara retro, la bola de nieve y la pecera.",
      "savetheshelf.about.p2": "Consulta la categoría gramatical y la definición de diccionario en pantalla, pulsa letras para descubrir la palabra oculta y aprende vocabulario bilingüe al terminar cada ronda.",
      "savetheshelf.features.heading": "Características",
      "savetheshelf.features.f1": "Modo libre y reparación de balda: sube tu multiplicador de puntos y resuelve tres palabras seguidas sin fallos para recuperar un objeto roto.",
      "savetheshelf.features.f2": "Reto diario de 5 palabras: cinco palabras nuevas cada día, iguales para todo el mundo, con racha diaria y resultados listos para compartir sin destripes.",
      "savetheshelf.features.f3": "Reto entre amigos: crea un enlace con tu propia palabra secreta y una pista opcional, sin registro.",
      "savetheshelf.features.f4": "Paquetes bilingües sin conexión: cambia cuando quieras entre diccionarios en español e inglés con soporte completo para la Ñ y las tildes.",
      "savetheshelf.features.f5": "Ayudas opcionales y respuesta táctil: usa el escáner vocal para una pista, pega la pecera una vez por partida en Modo libre y disfruta de sonido nítido, vibración háptica y marcadores y logros de Google Play Games.",
      "savetheshelf.features.f6": "Partidas rápidas sin conexión y opción sin anuncios justa: una compra única elimina banners y anuncios entre partidas, manteniendo opcionales los vídeos de recompensa."
    }
  };

  var mediaQuery = window.matchMedia ? window.matchMedia(DARK_QUERY) : null;
  var catalog = null;
  var currentLang = "en";

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Storage can be unavailable in private modes; the page still works. */
    }
  }

  function detectLang() {
    var saved = readStorage(LANG_KEY);
    if (saved === "en" || saved === "es") return saved;
    var browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.indexOf("es") === 0 ? "es" : "en";
  }

  function translate(key, lang) {
    var dictionary = I18N[lang] || I18N.en;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) return dictionary[key];
    if (Object.prototype.hasOwnProperty.call(I18N.en, key)) return I18N.en[key];
    return "";
  }

  function each(selector, callback) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) callback(nodes[i]);
  }

  function applyTranslations(lang) {
    each("[data-i18n]", function (element) {
      element.textContent = translate(element.getAttribute("data-i18n"), lang);
    });
    each("[data-i18n-html]", function (element) {
      element.innerHTML = translate(element.getAttribute("data-i18n-html"), lang);
    });
    each("[data-i18n-aria-label]", function (element) {
      element.setAttribute("aria-label", translate(element.getAttribute("data-i18n-aria-label"), lang));
    });
    each("[data-i18n-title]", function (element) {
      element.setAttribute("title", translate(element.getAttribute("data-i18n-title"), lang));
    });
    each("[data-i18n-content]", function (element) {
      element.setAttribute("content", translate(element.getAttribute("data-i18n-content"), lang));
    });
    each("[data-i18n-alt]", function (element) {
      element.setAttribute("alt", translate(element.getAttribute("data-i18n-alt"), lang));
    });
    each("[data-i18n-src-en][data-i18n-src-es]", function (element) {
      var nextSrc = element.getAttribute("data-i18n-src-" + lang) || element.getAttribute("data-i18n-src-en");
      if (nextSrc && element.getAttribute("src") !== nextSrc) {
        element.setAttribute("src", nextSrc);
      }
    });

    var page = document.body.getAttribute("data-page") || "index";
    document.title = translate("meta." + page + ".title", lang);
  }

  function setLanguage(lang, persist) {
    if (lang !== "en" && lang !== "es") lang = "en";
    currentLang = lang;
    document.documentElement.lang = lang;
    if (persist) writeStorage(LANG_KEY, lang);

    each("[data-lang-option]", function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang-option") === lang ? "true" : "false");
    });

    applyTranslations(lang);
    renderGames(lang);
  }

  function themePreference() {
    var saved = readStorage(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  }

  function resolvedTheme(preference) {
    if (preference === "light" || preference === "dark") return preference;
    return mediaQuery && mediaQuery.matches ? "dark" : "light";
  }

  function applyTheme(preference, persist) {
    if (preference !== "light" && preference !== "dark") preference = "system";
    document.documentElement.setAttribute("data-theme", resolvedTheme(preference));
    if (persist) writeStorage(THEME_KEY, preference);

    each("[data-theme-option]", function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-theme-option") === preference ? "true" : "false");
    });
  }

  function gameTitle(game, lang) {
    if (game.title) return game.title[lang] || game.title.en || game.slug || "";
    return game.slug || "";
  }

  function gameTagline(game, lang) {
    if (!game.tagline) return "";
    return game.tagline[lang] || game.tagline.en || "";
  }

  function renderEmptyState(container, lang) {
    var empty = document.createElement("div");
    empty.className = "empty-state";

    var title = document.createElement("strong");
    title.textContent = translate("games.empty.title", lang);
    empty.appendChild(title);
    empty.appendChild(document.createElement("br"));
    empty.appendChild(document.createTextNode(translate("games.empty.body", lang)));

    container.appendChild(empty);
  }

  function renderGames(lang) {
    var container = document.getElementById("games-list");
    if (!container) return;

    var games = catalog && catalog.games ? catalog.games : [];
    var active = [];
    for (var i = 0; i < games.length; i++) {
      if (games[i] && games[i].active) active.push(games[i]);
    }

    while (container.firstChild) container.removeChild(container.firstChild);

    if (active.length === 0) {
      renderEmptyState(container, lang);
      return;
    }

    for (var j = 0; j < active.length; j++) {
      var game = active[j];
      var card = document.createElement("article");
      card.className = "game-card";

      var header = document.createElement("div");
      header.className = "game-card-header";

      if (game.iconUrl) {
        var icon = document.createElement("img");
        icon.className = "game-icon";
        icon.src = game.iconUrl;
        icon.alt = "";
        icon.width = 52;
        icon.height = 52;
        icon.loading = "lazy";
        header.appendChild(icon);
      }

      var title = document.createElement("h3");
      title.textContent = gameTitle(game, lang);
      header.appendChild(title);
      card.appendChild(header);

      var tagline = gameTagline(game, lang);
      if (tagline) {
        var paragraph = document.createElement("p");
        paragraph.textContent = tagline;
        card.appendChild(paragraph);
      }

      var actions = document.createElement("div");
      actions.className = "game-card-actions";

      if (game.packageId) {
        var cta = document.createElement("a");
        cta.className = "btn";
        cta.href = "https://play.google.com/store/apps/details?id=" + encodeURIComponent(game.packageId);
        cta.target = "_blank";
        cta.rel = "noopener";
        cta.textContent = translate("games.playCta", lang);
        actions.appendChild(cta);
      }

      if (game.slug) {
        var learnMore = document.createElement("a");
        learnMore.className = "btn btn-secondary";
        learnMore.href = "/games/" + encodeURIComponent(game.slug) + "/";
        learnMore.textContent = translate("games.learnMoreCta", lang);
        var learnMoreTitle = gameTitle(game, lang);
        if (learnMoreTitle) {
          learnMore.setAttribute("aria-label", learnMore.textContent + ": " + learnMoreTitle);
        }
        actions.appendChild(learnMore);
      }

      if (actions.firstChild) {
        card.appendChild(actions);
      }

      container.appendChild(card);
    }
  }

  function loadCatalog() {
    if (!document.getElementById("games-list") || !window.fetch) return;

    window.fetch("/catalog.json", { cache: "no-cache" })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (data) {
        catalog = data;
        renderGames(currentLang);
      })
      .catch(function () {
        catalog = null;
        renderGames(currentLang);
      });
  }

  function setCurrentYear() {
    var year = String(new Date().getFullYear());
    each("[data-current-year]", function (element) {
      element.textContent = year;
    });
  }

  function bindControls() {
    each("[data-lang-option]", function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.getAttribute("data-lang-option"), true);
      });
    });

    each("[data-theme-option]", function (button) {
      button.addEventListener("click", function () {
        applyTheme(button.getAttribute("data-theme-option"), true);
      });
    });
  }

  function onSystemThemeChange() {
    if (themePreference() === "system") applyTheme("system", false);
  }

  var CHALLENGE_TOKEN_PATTERN = /^[A-Za-z0-9_-]{1,256}$/;

  function hasChallengeToken(search) {
    if (!search || search.length < 3) return false;
    var rawValue = "";
    if (typeof window.URLSearchParams === "function") {
      rawValue = new window.URLSearchParams(search).get("c") || "";
    } else {
      var query = search.charAt(0) === "?" ? search.slice(1) : search;
      var pairs = query.split("&");
      for (var i = 0; i < pairs.length; i++) {
        var idx = pairs[i].indexOf("=");
        if (idx > 0 && pairs[i].slice(0, idx) === "c") {
          rawValue = pairs[i].slice(idx + 1);
          break;
        }
      }
    }
    var trimmed = rawValue.replace(/^\s+|\s+$/g, "");
    return CHALLENGE_TOKEN_PATTERN.test(trimmed);
  }

  function initChallengeBanner() {
    var banner = document.getElementById("challenge-banner");
    if (!banner) return;

    if (hasChallengeToken(window.location.search)) {
      banner.hidden = false;
    }

    var dismissButton = banner.querySelector("[data-challenge-dismiss]");
    if (dismissButton) {
      dismissButton.addEventListener("click", function () {
        banner.hidden = true;
      });
    }
  }

  function init() {
    currentLang = detectLang();
    setLanguage(currentLang, false);
    applyTheme(themePreference(), false);
    bindControls();
    initChallengeBanner();
    setCurrentYear();
    loadCatalog();

    if (mediaQuery) {
      if (mediaQuery.addEventListener) mediaQuery.addEventListener("change", onSystemThemeChange);
      else if (mediaQuery.addListener) mediaQuery.addListener(onSystemThemeChange);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
