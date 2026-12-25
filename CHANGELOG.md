# Changelog

## 2.9.1

- NPC Coin Drops no longer pays a token again when it is copied and pasted, cut to another scene, or
  turned back from a transformation. Summoned creatures no longer get coins.
- Remove Electrum also hides electrum in the member list on group sheets.
- Header Collapse no longer adds a second toggle to sections dnd5e can already collapse (Renown).
- Sort Spells by Level and Sort Monsters by CR do less work: headers are only added for newly loaded
  results instead of being rebuilt on every change in the compendium browser.
- Change Target After Roll updates the attack and its damage cards together instead of one by one.
- Change Target After Roll also works on attacks that the Chat Merge module shows inside the item card.
- Label Roll Bonuses adds its rows to the damage breakdown after the card is drawn, instead of
  replacing dnd5e's own template, so future system changes to it are kept.

## 2.9.0

- Removed the Auto Kill NPCs setting: dnd5e now does this itself. It is off by default, so turn on
  Auto-Apply Downed in the system's combat settings. The system only applies it during combat, and
  leaves important NPCs unconscious or unmarked instead of dead.

## 2.8.0

- GM Hide WoW Crafting Button setting (on by default): removes the hammer crafting button the
  D&D: World of Warcraft module adds to character sheets, for anyone using a different crafting
  module.

## 2.7.0

- Removed the Chat Card Button Labels setting and its Configure Labels dialog: dnd5e now labels
  chat card buttons itself.

## 2.6.0

- GM Change Target After Roll setting (on by default): click the bullseye icon on an attack chat
  card to replace its targets with your current targets, or clear them if nothing is targeted.
  Hit or miss is re-checked against the new targets' AC, and damage cards from the same use
  (already rolled or rolled later) follow them.

## 2.5.0

- Label Roll Bonuses now works on every roll, including damage, healing and recharge rolls, not
  just d20 rolls; a greataxe hit reads `1d12 + 4[Str]`. Labels can never change a roll's damage
  type.
- Damage chat cards list each labelled flat bonus on its own row in the roll breakdown, the same
  way attack rolls show `STR +4` and `PROF +3`.
- Bonuses from active effects are named after the effect again instead of just "Bonus" (broken
  since dnd5e 6.0). Effects on the item being rolled are included too.

## 2.4.0

- GM Sort Monsters by CR setting (on by default): monster results in the compendium browser are
  ordered by Challenge Rating (no CR last), then by name, with a header above each CR.
- Sort Spells by Level headers now match the dnd5e chat card header (red bar, gold border).
- Label Roll Bonuses no longer breaks a situational bonus that already has its own label, such as
  `1d4[Bless]` typed in or added by Roll Messages; the bonus was being dropped from the roll.

## 2.3.0

- GM Auto Kill NPCs setting (on by default): an NPC that drops to 0 hit points is marked dead
  (token overlay) and defeated in combat; healing it above 0 hit points removes both.

## 2.2.0

- Personal Scroll Tooltips Without Locking setting (on by default): the mouse wheel scrolls a
  long tooltip while it is showing, instead of the sheet underneath, so it no longer has to be
  locked with a middle-click first.
- Module title is now "D&D 5e Quality of Life".

## 2.1.0

- Personal Advantage Highlight setting: the d20 roll dialog keeps the Advantage, Normal or
  Disadvantage button highlighted and shows why (e.g. "Disadvantage: Poisoned, Chain Mail"),
  including when advantage and disadvantage cancel out or a mode is forced or blocked.
- Module links now point to the renamed GitHub repository, DnD5e-Quality-of-Life.

## 2.0.0

Rebuilt from scratch for Foundry VTT v14 and D&D 5e 6.0.

- Enable Module master switch.
- GM settings: Hide Prices (Players), Hide Chat Enrichment Menu (Players), Label Roll Bonuses,
  NPC Coin Drops, Remove Electrum, Roll Table Alphabetical Sort, Find Familiar Browser,
  Sort Spells by Level.
- Personal settings: Chat Card Button Labels (with Configure Labels), Container Item Rolls,
  Disable Item Tooltips, Enable Journal Tab, Header Collapse, Item Name Expands.
- Personal Color Blind Mode: red-green safe blue/orange colours for rolls, health bars and damage.
- Journal notes are private to each user and saved on their user account.
