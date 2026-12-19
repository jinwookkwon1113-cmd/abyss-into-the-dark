# ETERNIA — Shards of Dawn

A browser-based, top-down cooperative fantasy RPG prototype.

## Play

After GitHub Pages publishes the folder, open:

https://jinwookkwon1113-cmd.github.io/abyss-into-the-dark/eternia/

## Start a party

1. Open the page and choose a character name and class.
2. One player selects **새 모험 만들기**.
3. Share the eight-character party code with friends.
4. Friends choose their character and enter the code under **친구와 합류**.

The party supports up to six players, including the host.

## Classes

- **Warrior:** close-range attacks, high health, and a nearby area skill.
- **Mage:** slower movement, ranged magic, and a burst skill.
- **Ranger:** fast movement, ranged shots, and a three-shot skill.

## Controls

- WASD / arrow keys: move
- Space / click: basic attack
- F: class skill
- E: interact with nearby characters or loot
- Q: use a healing potion
- I: open equipment and inventory
- Mobile: use the on-screen movement and action controls

## Current prototype features

- A shared world snapshot managed by the room host
- Peer-to-peer data connections through PeerJS
- Village, forest, NPCs, monsters, and a forest guardian
- Three character classes, XP, levels, gold, healing potions, and equipment
- A six-slime quest, a merchant, equipment drops, and a basic inventory
- Up to six players in one party

## Multiplayer architecture and limitations

GitHub Pages serves the static game files. PeerJS Cloud is used for signaling; after peers connect, gameplay data is sent directly between browsers using WebRTC data connections. The room creator's browser hosts the game simulation, so the host must keep the page open. If the host closes the page, the party session ends.

PeerJS documents that direct connections can fail on some restrictive networks or NAT configurations; those cases may require a TURN relay or a separately hosted signaling/relay setup. This prototype does not include accounts or a persistent online database, so character progress is session-based.

This is an early playable prototype, not a production MMO.