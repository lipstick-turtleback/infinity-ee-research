# HYP-001: The combat log adds situational bonuses to the roll

- Level: E0, prompted by `EV-FORUM-TOHITLOG`

The number after the natural roll in the combat log may contain only bonuses on top of
base THAC0, and may leave out the target's armor class.

**Why it matters:** every experiment that reads modifiers from the log depends on it.

**Test:** attack the same target with the attacker's bonus changed by exactly 1, then with
the target's armor class changed by exactly 1. Note which change alters the logged number.
