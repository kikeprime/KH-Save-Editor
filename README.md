# Kingdom Hearts Save Editor Online
List of supported games:
- Kingdom Hearts (all vanilla releases)
- Kingdom Hearts Final Mix (Remix too)
- Kingdom Hearts II Japan
- Kingdom Hearts II USA (EU should be the same as this)
- Kingdom Hearts II Final Mix (Remix too)
- Kingdom Hearts Birth by Sleep Japan
- Kingdom Hearts Birth by Sleep USA (EU should be the same as this)
- Kingdom Hearts Birth by Sleep Final Mix (Remix too)
- Kingdom Hearts 0.2 Birth by Sleep —A fragmentary passage— (PS4 and PC should be the same)
- Kingdom Hearts III + ReMind (PC only)

This is an online save editor for the Kingdom Hearts series written in pure HTML and JavaScript hosted via GitHub Pages at: https://kikeprime.github.io/KH-Save-Editor

The mission of the repo is to create the deepest crossplatform save editor for most of the Kingdom Hearts games. The `main` branch which is not the default branch of the repo anymore is written in Python using Plotly Dash for the GUI and it's kept for the sole reason that it can read save files from emulator RAMs so for especially KH1&2 I'll keep their original Dash versions updated.

## How to use
- Select the game and its version. The dropdown groups the selectable versions by game.
- Select a file with the browser's file picker.
- The parser doesn't care for now what file you provide so BE CAREFUL with the game and version choices!
- Make sure the selected game is correct before you press save. The game version doesn't matter FOR NOW but the game does.

# Features
## KH1 features
- Support for both vanilla and Final Mix save files.
- The slot's system.bin:
    - Playtime: Hours, minutes, seconds and the modulo 60 since it's stored in frames which are seconds times 60 (in NTSC builds; I haven't tested any PAL versions).
    - Load Menu Preview:
        - Preview Level
        - Preview Munny
        - Preview Room
        - Preview Difficulty: Doesn't exist in vanilla JP so in vanilla mode the file's content is checked to decide if it's a vanilla USA one or vanilla JP one.
- General:
    - Leveling Curve and Path
    - World, Room, Set
    - Party
    - Munny
- Characters:
    - Stats:
        - Level & EXP
        - HP & Max HP
        - MP & Max MP
        - Sub MP: The orange MP bar. See the repo's wiki for how it works.
        - Strength & Defense
        - Elemental Resistances
        - Unlocked Spells
    - Equipment:
        - Weapon
        - Accessory Slots & Equipped Accessories
        - Item Slots & Equipped Items
    - Abilities
    - Customize:
        - Sora:
            - Shortcuts
            - Magic levels
            - Unlocked Summons
        - Party:
            - Battle AI Settings
    - Shared Abilities
- Inventory
- Jiminy's Journal:
    - Journal Flags:
        - Jiminy's Journal unlocked
        - Heartless are powered up (Battle Level increase flag; End of the World can reenable it)
        - Gummi Ship Save Point option is usable
    - Chronicles:
        - Unlock flags for the ingame Chronicles tab's entries
    - Ansem's Report
        - Unlock flags for the ingame Ansem's Report tab's entries
    - Characters:
        - Unlock flags for the ingame Characters tab's entries
        - Heartless Kill Counts
    - 101 Dalmatians:
        - Event Flags
        - Gift Flags
        - 99 Puppies unlock flags
    - Trinity List:
        - Trinity Unlock Flags
        - Per type options:
            - Count: Automatically recalculated
            - Unlocked Trinities
    - Mini Games:
        - Minigame records
        - Destiny Islands:
            - Sora vs Riku
            - Sora vs FF Trio (Tidus, Wakka, Selphie)
    - —Battle Record— (Battle Report in later games):
        - Heartless defeated
        - Times defeated
        - Attacks deflected
        - Times hit by an enemy
        - Total item usage
        - Party member knockouts
        - Curative spells cast on friend
        - Hidden Statistics:
            - Times taken damage
            - Times using your weapon
    - Treasures:
        - Treasure Chest flags (Vanilla chest contents aren't always correct yet but FM should be 100% correct.)
        - Postcard flags including the vanilla JP exclusive 1st District balcony barrel.
        - Atlantica Clam flags
        - Big Ben Door flags
    - Synthesis:
        - Synthesized Items flags
- Config:
    - Config menu options. It reflects the PS2 versions' options. Some of them are repurposed in Remix versions. PS3 and PC differs in that PC repurposes more options.
    - Auto Lock
    - Target Lock
    - Camera
    - Vibration
    - Sound
    - Data Install & Difficulty (in vanilla they're shared; in FM they're separate)
- Worlds:
    - World Status
    - Landing Points
    - Progress
- Misc:
    - Name of the raft
    - Backed up keychain
- Gummi Ships:
    - Ships:
        - Selected Gummi Ship
        - Name
        - Block Count
        - Assembly Area
        - Transform Pair
        - Every property of its Gummi Blocks:
            - Type
            - Coordinates
            - Orientation
            - Color (for now you must specify its ID because I haven't named the shades)
    - Gummi Inventory including Final Mix exclusives
    - Gummi Ship Control Config (PC Remix ignores it but PS3 Remix doesn't)
    - Gummi Ship Missions:
        - Score Report & High Score Report:
            - Enemy Ships
            - Obstacles
            - Power
            - Armor
            - Shields
            - Special
            - Gummi Blocks
            - Blueprints
            - World Departed From
- Inventory and Ability dropdowns feature Final Mix exclusives in vanilla mode for modding reasons.

## KH2 features
- Support for vanilla Japanese, vanilla USA and Final Mix save files. Vanilla JP is entirely my research because it greatly differs from vanilla USA so I had to rediscover the equivalent fields.
- General:
    - Global Playtime
    - Leveling Path
    - World, Room, Door
    - Munny
    - EXP
    - Current Drive Form and Summon
- Characters:
    - Stats:
        - Level
        - HP & Max HP
        - MP & Max MP
        - Number of applied Strength, Magic, AP and Defense Boosts
    - Equipment:
        - Armor Slots & Equipped Armors
        - Accessory Slots & Equipped Accessories
        - Item Slots & Equipped Items
    - Abilities: Due to technical reasons I only allow you to fill max - 2 slots.
    - Customize:
        - Everyone:
            - Auto Reload
            - Battle Style
            - Ability Styles
        - Sora:
            - Shortcuts
            - ReFined Shortcut Sets and Current Shortcut Set
            - ReFined Limit Form Limit Shortcuts
- Drive Forms:
    - Stats:
        - Form Level & EXP
        - Weapon
    - Abilities: Due to technical reasons I only allow you to fill max - 2 slots.
- Inventory
- Jiminy's Journal:
    - Bestiary:
        - Heartless and Nobody kill counts
        - Reaction Command counters
        - Limit max scores
    - Treasures
    - Minigames
- Config:
    - Difficulty
- Worlds:
    - Playtime
    - Progress Flags
    - Place Scripts

## BBS features
UNDER PORTING FROM DASH!!!
- General:
    - Playtime: Hours, minutes, seconds
    - World, Room, Door
    - Munny
- Character:
    - Weapon
    - Level & EXP
    - HP & Max HP
    - Strength, Magic, Defense
    - Resistances: Fire, Blizzard, Thunder, Dark
    - Arena Level
    - Arena Medals & Total Arena Medals
- Commands:
    - Decks:
        - Equipped Deck
        - Deck Name: No EU support yet so don't change them if you have EU characters. It's currently standard Shift-JIS.
        - Action Commands
        - Battle Commands
        - Shotlock
- Config:
    - Difficulty

## KH0.2 features
- Unlike the rest of the supported games, all slots are in one big file thus most config options affect all of them.
- Both decrypted raw files and the PC PNG are directly supported because there's no need for slot management.
- A few global config options.

## KH3 features
- Support for both raw encrypted and decrypted save files
- Proper decryption and encryption
- You need to provide your account ID if it's not 1638
- Saving will put out both encrypted and decrypted files
- Playtime
- Desire and Power Choices
- Party
- Munny
- EXP
- Difficulty
- Advanced general options:
    - Map Path and Map Spawn
    - Player Script and Player Pawn

## Remix PC PNG support
- All legacy PC games' PNG files can be managed in the online version.
- It's an independent tool from the save editor.
- Press the "Open KH Remix PNG Editor" button to switch to this tool. There's a self explanatory button there to switch back.

## What not to expect
- No memory card file support. Use folder type memory card instead.
- This online version CANNOT attach to emulators.

# Documentation
For now, on the `main` branch `kh1_src/kh1.py` and `kh2_src/kh2.py` double as save file documentations for the respective games. It's another long term goal to create user-friendly documentations.
The repo's wiki is created for that user-friendly documentation but is nowhere near from being up-to-date.

# Known issues
- It's heavily work in progress so expect issues.
- There are placeholder tabs that won't show anything. This isn't a bug, they just aren't implemented yet.

# Special thanks
- Xeeynamo: [Kingdom Save Editor](https://github.com/Xeeynamo/KingdomSaveEditor) the main inspiration of the project
- [Game Tools Collection](https://github.com/RyudoSynbios/game-tools-collection/blob/master/src/lib/templates/kingdom-hearts-ps2) for an [online PS2 KH1 save editor](https://game-tools-collection.com/kingdom-hearts-ps2/save-editor) that provided lots of used info
- GICU for providing various [KH1 flags](https://github.com/gaithern/KH1FM-RANDOMIZER/blob/36569375fa6f12074e02f6a2b9b09175e76a53cf/Static%20Files/scripts/1fmRandoSendAPLocations.lua) like the treasure chests and other helps
- dedede123 & fungualtissue1230 for the PowerShell script to decrypt and encrypt the KH3 PC save files
- The OpenKH community for various helps including modding the KH games
- The RetroAchievements community for the Code Notes and the fun sets and not just the KH ones
