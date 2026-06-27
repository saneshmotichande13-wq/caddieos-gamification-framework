# Progression

This framework separates long-term progression from competitive standing.

## XP

XP is intended to represent learning activity and accumulated development. In
the demo engine, XP never decreases. Penalties affect League Points and
Integrity Score, not historical XP.

## League Points

League Points are separate from XP and are intended for seasonal competition.
The demo config applies different verification weights to self-reported and
coach-approved rounds.

## Demo Values

`DemoProgressionConfig` contains fictional defaults only. Production adopters
must define their own thresholds, weights, rewards, penalties and eligibility
rules.

