# Integrity

The framework includes a generic Integrity Score interface for applications
that want to model trust, verification quality or behavioural penalties.

The demo implementation is deliberately simple:

- initial score: fictional;
- coach approval can increase score;
- rejected rounds or penalties can reduce score;
- score is clamped between configured minimum and maximum values.

This is **not** anti-cheating logic. It does not include fraud detection,
private rules, behavioural models or production enforcement policy. Production
adopters must define their own governance and appeals process.

