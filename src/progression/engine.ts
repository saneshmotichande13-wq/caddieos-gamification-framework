import type {
  DemoProgressionConfig,
  Mission,
  PenaltyEvent,
  ProgressionProfile,
  RewardEvent,
  Round,
  RoundProgressionResult,
  VerificationStatus
} from "../models/types.js";
import { DemoProgressionConfig as defaultConfig } from "./config.js";

export function verificationWeight(status: VerificationStatus, config: DemoProgressionConfig = defaultConfig): number {
  if (status === "coach_approved") return config.verificationWeights.coachApproved;
  if (status === "self_reported") return config.verificationWeights.selfReported;
  return config.verificationWeights.rejected;
}

export function calculateRoundProgression(
  round: Round,
  config: DemoProgressionConfig = defaultConfig
): RoundProgressionResult {
  const holesCompleted = round.holeScores.length;
  const weight = verificationWeight(round.verification.status, config);
  const approvedBonus = round.verification.status === "coach_approved" ? config.coachApprovedBonusXp : 0;
  const xpAwarded = round.verification.status === "rejected"
    ? 0
    : config.participationXp + holesCompleted * config.perHoleXp + approvedBonus;
  const leaguePointsAwarded = Math.round(config.baseLeaguePoints * weight);

  return { xpAwarded, leaguePointsAwarded, verificationWeight: weight };
}

export function levelForXp(totalXp: number, thresholds: number[] = defaultConfig.levelThresholds): number {
  return thresholds.reduce((level, threshold, index) => (totalXp >= threshold ? index + 1 : level), 1);
}

export function createProgressionProfile(playerId: string): ProgressionProfile {
  return {
    playerId,
    totalXp: 0,
    level: 1,
    leaguePoints: 0,
    completedMissionIds: [],
    achievementIds: []
  };
}

export function applyRoundProgression(
  profile: ProgressionProfile,
  round: Round,
  config: DemoProgressionConfig = defaultConfig
): ProgressionProfile {
  const result = calculateRoundProgression(round, config);
  const totalXp = Math.max(profile.totalXp, profile.totalXp + Math.max(0, result.xpAwarded));
  return {
    ...profile,
    totalXp,
    level: levelForXp(totalXp, config.levelThresholds),
    leaguePoints: profile.leaguePoints + result.leaguePointsAwarded
  };
}

export function applyMissionCompletion(profile: ProgressionProfile, mission: Mission): ProgressionProfile {
  if (profile.completedMissionIds.includes(mission.id)) return profile;
  const totalXp = Math.max(profile.totalXp, profile.totalXp + mission.rewardXp);
  return {
    ...profile,
    totalXp,
    level: levelForXp(totalXp),
    leaguePoints: profile.leaguePoints + mission.rewardLeaguePoints,
    completedMissionIds: [...profile.completedMissionIds, mission.id]
  };
}

export function applyReward(profile: ProgressionProfile, reward: RewardEvent): ProgressionProfile {
  const totalXp = Math.max(profile.totalXp, profile.totalXp + reward.xpDelta);
  return {
    ...profile,
    totalXp,
    level: levelForXp(totalXp),
    leaguePoints: profile.leaguePoints + reward.leaguePointDelta
  };
}

export function applyPenalty(profile: ProgressionProfile, penalty: PenaltyEvent): ProgressionProfile {
  return {
    ...profile,
    leaguePoints: profile.leaguePoints + penalty.leaguePointDelta
  };
}

