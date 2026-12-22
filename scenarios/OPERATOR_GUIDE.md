# Operator guide: the first two experiments

For a person playing BG2:EE. Write down only what the game shows. If something does not work
as described here, note that instead of guessing: neither this guide nor the test mod has been
tried in the game.

## The test mod

The mod holds small original items and creatures, made for these two experiments. It contains
nothing from the game and has no names or descriptions, so its items look blank.

| Name | What it is |
| --- | --- |
| `ZRHIT` | Weapon with no to-hit bonus, 1 damage |
| `ZRTHAC` | Ring that sets base THAC0 to 14 |
| `ZRTARGET` | Creature with armour class 4 |
| `ZRDMG001`, `ZRDMG003`, `ZRDMG011` | Weapons that deal exactly 1, 3 or 11 crushing damage. Their to-hit bonus is documented as always hitting |
| `ZRTGTM50`, `ZRTGT000`, `ZRTGT001`, `ZRTGT050`, `ZRTGT099`, `ZRTGT100`, `ZRTGT125` | Creatures with -50, 0, 1, 50, 99, 100 or 125% crushing resistance |
| `ZRRES...` | The rings that give those creatures their resistance, with the same endings |

All creatures are hostile, do not act by themselves, and start with 100 of 200 hit points.

**Install it**

1. Copy the whole game folder, and use only the copy for testing.
2. Build the files. They go to `.private/test-mod`:

   ```bash
   npm run test-mod
   ```

3. In the copy, make a folder called `override` next to `chitin.key`, if there is none. Copy the
   20 files into it.
4. Turn on the game's own console. Close the game, open `Baldur.lua` in the game's folder inside
   `Documents`, keep a backup, and add this line:

   ```text
   SetPrivateProfileString('Program Options','Debug Mode','1')
   ```

   Every copy of the game may share this file. Put the backup back when testing is over.

To remove the mod, delete the files whose names start with `ZR`.

**Use it.** Load a game, press Ctrl and Space, type a command and press Enter:

```text
C:CreateItem("ZRHIT")
C:CreateCreature("ZRTARGET")
```

## Before you start

1. Check that the main menu shows version `2.7.3.0`. If the game has been updated, record the new
   number instead.
2. Start a separate game for testing, so that no real save is at risk.
3. Set the difficulty to Core Rules.
4. In the feedback options, turn on everything about attack rolls, hits and damage.
5. Turn on automatic pause at the end of a round, so that no log line is missed.
6. Save before creating any creature. Saving may be refused while an enemy is in sight.
7. Take screenshots of the record screens and the log. Keep them in `.private/`, which Git
   ignores. Do not add them to the repository.

## COMBAT-THAC0-001: does an equal total hit?

Expect 100 to 200 attacks, because each natural roll comes up only once in 20 on average. An
attacker with several attacks per round saves time. Even a few attacks at exactly the needed
number are worth recording.

1. Choose an attacker without spells or other effects. Remove all magical items.
2. Create `ZRTHAC` and `ZRHIT`, and equip both. Leave the off hand empty.
3. Write down the THAC0 on the record screen. **Needed = THAC0 - 4.** If it shows 14, needed is 10.
4. Create `ZRTARGET`, attack it from the front, and do not hide or turn invisible.
5. For each attack, write down the natural roll, the modifier, the total, and hit or miss. Leave
   out natural 1 and 20, which follow rules of their own.
6. Stop when the totals just below, at and just above the needed number have each appeared at
   least 5 times.

| What you see | Meaning |
| --- | --- |
| The lowest total that hits equals the needed number | Equal is enough |
| The needed number misses and one more hits | The total must be greater |
| The turning point is somewhere else | A modifier was missed. Note everything and do not decide |

**Without the mod**, let one party member attack another. The record screens show THAC0 and armour
class. Use a plain weapon, and take armour, shield and magical items off the target.

Example of the form, with made-up values:

```bash
npm run observe -- add COMBAT-THAC0-001 --operator INITIALS --game-version 2.7.3.0 --platform macos --mod zr-test-mod --inputs '{"thac0":14,"armorClass":4,"naturalRoll":10,"modifier":0}' --observed '{"total":10,"hit":true}'
```

## COMBAT-DAMAGE-001: how is damage rounded?

This needs the mod. There are 21 conditions: three weapons against seven creatures.

1. Use an attacker without spells, other effects or magical items.
2. **Check the weapons first.** Hit `ZRTGT000` with each one. It should take 1, 3 and 11 damage.
   If not, something adds to the damage: find out what before going on. Also check that 11 damage
   to `ZRTGTM50` is more than 11. If it is not, the negative resistance did not work.
3. Hit each other creature with each weapon. Leave out critical hits.
4. Write down the damage shown in the log, the amount resisted if it is shown, and any healing.

These hits tell the possible rules apart:

| Damage | Resistance | Resisted part cut to a whole number | Final damage rounded down | Rounded to nearest, half up |
| --- | --- | --- | --- | --- |
| 11 | 50% | 6 | 5 | 6 |
| 11 | 1% | 11 | 10 | 11 |
| 11 | 99% | 1 | 0 | 0 |
| 3 | -50% | 4 | 4 | 5 |

A hit of 11 at 99% separates the first rule from the other two, and one at 1% separates the
second. At 100% and 125% note whether the creature takes nothing or is healed.

Example of the form, with made-up values:

```bash
npm run observe -- add COMBAT-DAMAGE-001 --operator INITIALS --game-version 2.7.3.0 --platform macos --mod zr-test-mod --inputs '{"damage":11,"resistancePercent":50}' --observed '{"damageTaken":6}'
```

## Afterwards

- `npm run observe -- summary <ID>` groups the results.
- Recording a BG2:EE trial marks the experiment as executed. Do not record practice attacks.
- Use initials or a pseudonym as operator. The records are public once pushed.
