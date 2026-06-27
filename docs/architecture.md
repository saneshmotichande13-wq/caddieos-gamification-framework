# Architecture

The framework is intentionally small and policy-driven.

## Layers

- `src/models` defines TypeScript interfaces for golf-learning entities.
- `src/schemas` provides JSON Schemas and validation helpers.
- `src/progression` calculates demonstration XP, levels and League Points.
- `src/verification` models self-reported and coach-approved rounds.
- `src/integrity` provides a generic Integrity Score interface.
- `src/missions` evaluates fictional mission completion.
- `src/rankings` ranks players and teams by League Points.
- `examples` contains fictional fixtures and a three-hole demo.

## Boundary

The framework is not a hosted product and does not include storage, payments,
GPS, OCR, map providers, private scoring logic, real player data or real club
data. Applications should use this as a reusable domain and policy layer, then
connect their own storage, authentication, governance and compliance systems.

