import type { DemoProgressionConfig } from "../models/types.js";

export const ExampleVerificationWeights = {
  selfReported: 0.35,
  coachApproved: 1,
  rejected: 0
} as const;

export const FictionalIntegrityRules = {
  initialScore: 80,
  minimumScore: 0,
  maximumScore: 100,
  coachApprovedDelta: 2,
  selfReportedDelta: 0,
  rejectedDelta: -10
} as const;

export const DemoProgressionConfig: DemoProgressionConfig = {
  participationXp: 20,
  perHoleXp: 4,
  coachApprovedBonusXp: 40,
  levelThresholds: [0, 100, 250, 500, 900, 1400],
  baseLeaguePoints: 24,
  verificationWeights: ExampleVerificationWeights,
  integrity: FictionalIntegrityRules
};

