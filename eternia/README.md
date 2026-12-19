# ETERNIA — Shards of Dawn

A browser-based, top-down cooperative fantasy RPG prototype.

## Play

https://jinwookkwon1113-cmd.github.io/abyss-into-the-dark/eternia/

## Accounts and saved characters

- Register or sign in with a username and password.
- Passwords are PBKDF2-SHA-256 derived with a per-account random salt before being stored.
- Character name, level, XP, class, gold, potions, equipment, quest progress and hidden-class discoveries are saved in the current browser.
- **Important:** this is local browser storage, not a hosted account service. Accounts and character progress do not yet synchronize between devices or browsers. Clearing the browser's site data removes local accounts and saves. Do not reuse a sensitive password here.

## Start a party

1. Register or sign in.
2. One player selects **새 모험 만들기**.
3. Share the eight-character party code with friends.
4. Friends sign in on their own browser and enter the code under **친구와 합류**.

The party supports up to six players, including the host.

## Character progression and classes

Every new character begins as an **Unclassed Novice**. No class is selected on the account screen.

At level 5, an in-game class awakening prompt offers:
- **Warrior:** durable close-range fighter.
- **Mage:** ranged magic and burst damage.
- **Ranger:** fast ranged attacks and a multi-shot skill.

Three hidden classes can be discovered in the world by approaching and interacting with their faintly glowing shrines:
- **Shadowblade — 그림자 검객:** north-west forest shrine; a fast ambush fighter.
- **Druid — 숲의 현자:** north-east ancient spring; nature magic and healing.
- **Paladin — 성휘 기사:** south-east forgotten sanctuary; a durable guardian with healing.

A discovered hidden class is added to that character's unlocked class list. A character must be level 5 or higher to choose a class. After discovering a hidden class, an already-classed character may reopen the class selection prompt to change jobs. Press **C** to reopen the class menu.

## Controls

- WASD / arrow keys: move
- Space / click: basic attack
- F: class skill (unavailable to an unclassed novice)
- E: interact with NPCs, shrines, and loot
- Q: use a healing potion
- I: open equipment and inventory
- C: open the class menu after level 5
- Mobile: use the on-screen movement and action controls

## Current prototype features

- Local sign-up / sign-in and per-browser character saves
- Random-free shared world layout so each party member sees the same forest and shrine locations
- Shared world snapshot managed by the room host
- Peer-to-peer data connections through PeerJS
- Village, forest, NPCs, monsters, and a forest guardian
- Novice start, level 5 job awakening, three basic jobs and three hidden jobs
- XP, levels, gold, healing potions, equipment, and a forest quest
- Merchant, equipment drops, inventory, and hidden-class discovery
- Up to six players in one party

## Multiplayer architecture and limitations

GitHub Pages serves the static game files. PeerJS Cloud is used for signaling; gameplay data is then sent between browsers using WebRTC data connections. The room creator's browser hosts the game simulation, so the host must keep the page open. If the host closes the page, the party session ends.

This is an early playable prototype, not a production MMO. Local account records are not a secure server-side identity system, and gameplay data is not authoritative against a modified client. Cross-device accounts, cloud saves, persistent characters, secure server authority, and TURN fallback are future backend work.
