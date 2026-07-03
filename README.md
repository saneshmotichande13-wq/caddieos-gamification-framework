# CaddieOS Gamification Framework

An early-stage open-source TypeScript framework for gamified golf learning,
progression, missions, rankings and coach-verified play.

## Problem

Golf can appear difficult, expensive, slow, intimidating and insufficiently
engaging for new players, particularly younger generations. Many clubs,
coaches and academies want to create more motivating learning experiences, but
they should not have to rebuild generic progression, mission, ranking and
verification systems from zero.

## Vision

CaddieOS aims to make learning and practising real golf feel more like
progressing through a game, without replacing real golf.

## Framework Objective

This repository provides reusable building blocks that developers, clubs and
academies can adapt for gamified golf-learning experiences:

- XP and levels;
- missions and achievements;
- teams, rankings and rivalries;
- progress tracking;
- coach verification;
- self-reported and coach-approved rounds;
- integrity interfaces;
- rewards and penalties;
- statistics and training templates;
- JSON Schemas for model validation;
- fictional examples and a three-hole demo.

All defaults are fictional demonstration values. Production adopters must define
their own policies, thresholds, verification standards and integrity rules.

## Honest Status

This project is early-stage. It does not claim production stability, existing
adoption, partner clubs, external contributors, download metrics, proven impact
or a mature governance model.

CaddieOS is a separate commercial product. This repository contains only a
generic open-source framework. Club data, player information, commercial
functionality, branding, proprietary application code, private algorithms and
private course assets are not included.

## Installation

```bash
npm install
```

## Commands

```bash
npm run lint
npm run typecheck
npm run build
npm test
npm run demo
npm run audit:deps
```

## Quick Example

```ts
import {
  applyRoundProgression,
  createProgressionProfile,
  validateModel
} from "caddieos-gamification-framework";

const result = validateModel("player", {
  id: "player_alex_morgan",
  displayName: "Alex Morgan",
  academyId: "academy_northwind",
  joinedAt: "2026-02-01T09:00:00.000Z"
});

if (!result.valid) throw new Error(result.errors.join(", "));
```

### Using exported JSON Schemas

The npm package also exports raw JSON Schema files for runtime validators. For
example, a Node.js service can load the player schema with `ajv`:

```ts
import Ajv from "ajv";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const playerSchema = require("caddieos-gamification-framework/schemas/player");
const ajv = new Ajv({ allErrors: true });
const validatePlayer = ajv.compile(playerSchema);

if (!validatePlayer(candidatePlayer)) {
  throw new Error(ajv.errorsText(validatePlayer.errors));
}
```

Run the fictional demo:

```bash
npm run demo
```

## What Is Included

- TypeScript domain models.
- JSON Schemas and Ajv validation.
- Demo progression configuration.
- XP and League Points as separate values.
- Coach-approved and self-reported verification weighting.
- Mission completion.
- Reward and penalty interfaces.
- Generic Integrity Score interface.
- Player and team rankings.
- Fictional three-hole example using Northwind Golf Academy and Demo Links Course.

## What Is Not Included

- Private CaddieOS application source code.
- Proprietary UI, assets or product architecture.
- Production formulas, thresholds or anti-cheating logic.
- Real club, coach, player or course information.
- Credentials, API keys, private URLs or environment variables.
- Commercial roadmap, pricing or operational information.

## License

Apache License 2.0.

Apache-2.0 fits this framework because it is permissive, reusable by developers
and academies, and includes explicit patent terms. It permits use, modification,
distribution and sublicensing under the license terms. It does not grant rights
to CaddieOS branding, private datasets, proprietary commercial functionality or
logos. See `TRADEMARKS.md`.

## Documentation

- `docs/architecture.md`
- `docs/progression.md`
- `docs/verification.md`
- `docs/integrity.md`
- `docs/privacy-boundary.md`

