import type {
  IntegrityProfile,
  ProgressionConfig,
  PenaltyEvent,
  RoundVerification
} from "../models/types.js";
import { DemoProgressionConfig as defaultConfig } from "../progression/config.js";

export function clampIntegrity(score: number, config: ProgressionConfig = defaultConfig): number {
  return Math.max(config.integrity.minimumScore, Math.min(config.integrity.maximumScore, score));
}

export function createIntegrityProfile(playerId: string, config: ProgressionConfig = defaultConfig): IntegrityProfile {
  return {
    playerId,
    score: config.integrity.initialScore,
    notes: ["Fictional initial integrity score. Production policy must be defined by adopters."]
  };
}

export function applyVerificationToIntegrity(
  profile: IntegrityProfile,
  verification: RoundVerification,
  config: ProgressionConfig = defaultConfig
): IntegrityProfile {
  const delta = verification.status === "coach_approved"
    ? config.integrity.coachApprovedDelta
    : verification.status === "self_reported"
      ? config.integrity.selfReportedDelta
      : config.integrity.rejectedDelta;

  return {
    ...profile,
    score: clampIntegrity(profile.score + delta, config),
    notes: [...profile.notes, `Verification ${verification.status} applied with fictional delta ${delta}.`]
  };
}

export function applyPenaltyToIntegrity(
  profile: IntegrityProfile,
  penalty: PenaltyEvent,
  config: ProgressionConfig = defaultConfig
): IntegrityProfile {
  return {
    ...profile,
    score: clampIntegrity(profile.score + penalty.integrityDelta, config),
    notes: [...profile.notes, `Penalty applied: ${penalty.reason}`]
  };
}
