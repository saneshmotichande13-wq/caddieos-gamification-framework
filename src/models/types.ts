export type Identifier = string;

export type VerificationStatus = "self_reported" | "coach_approved" | "rejected";

export interface Academy {
  id: Identifier;
  name: string;
  teams: Team[];
  createdAt: string;
}

export interface Player {
  id: Identifier;
  displayName: string;
  academyId: Identifier;
  teamId?: Identifier;
  joinedAt: string;
  isJunior?: boolean;
}

export interface Coach {
  id: Identifier;
  displayName: string;
  academyId: Identifier;
  specialties: string[];
}

export interface Course {
  id: Identifier;
  name: string;
  holes: Hole[];
}

export interface Hole {
  id: Identifier;
  number: number;
  par: 3 | 4 | 5;
  displayName?: string;
  demoLengthYards?: number;
}

export interface RoundHoleScore {
  holeId: Identifier;
  strokes: number;
  putts?: number;
  fairwayHit?: boolean;
  greenInRegulation?: boolean;
}

export interface Round {
  id: Identifier;
  playerId: Identifier;
  courseId: Identifier;
  occurredAt: string;
  holeScores: RoundHoleScore[];
  verification: RoundVerification;
  missionIds?: Identifier[];
}

export interface Scorecard {
  id: Identifier;
  roundId: Identifier;
  playerId: Identifier;
  courseId: Identifier;
  totalStrokes: number;
  holesCompleted: number;
}

export interface Mission {
  id: Identifier;
  title: string;
  description: string;
  rewardXp: number;
  rewardLeaguePoints: number;
  criteria: {
    type: "complete_round" | "coach_verified_round" | "score_at_or_below" | "practice_task";
    target?: number;
  };
}

export interface Achievement {
  id: Identifier;
  title: string;
  description: string;
  xpAward: number;
}

export interface Team {
  id: Identifier;
  name: string;
}

export interface RankingEntry {
  playerId?: Identifier;
  teamId?: Identifier;
  displayName: string;
  leaguePoints: number;
  rank: number;
}

export interface ProgressionProfile {
  playerId: Identifier;
  totalXp: number;
  level: number;
  leaguePoints: number;
  completedMissionIds: Identifier[];
  achievementIds: Identifier[];
}

export interface IntegrityProfile {
  playerId: Identifier;
  score: number;
  notes: string[];
}

export interface RoundVerification {
  status: VerificationStatus;
  submittedAt: string;
  coachId?: Identifier;
  approvedAt?: string;
  note?: string;
}

export interface PenaltyEvent {
  id: Identifier;
  playerId: Identifier;
  reason: string;
  leaguePointDelta: number;
  integrityDelta: number;
  createdAt: string;
}

export interface RewardEvent {
  id: Identifier;
  playerId: Identifier;
  reason: string;
  xpDelta: number;
  leaguePointDelta: number;
  createdAt: string;
}

export interface TrainingTemplate {
  id: Identifier;
  title: string;
  focusArea: string;
  drill: string;
  recommendedMinutes: number;
}

export interface VerificationWeights {
  selfReported: number;
  coachApproved: number;
  rejected: number;
}

export interface DemoProgressionConfig {
  participationXp: number;
  perHoleXp: number;
  coachApprovedBonusXp: number;
  levelThresholds: number[];
  baseLeaguePoints: number;
  verificationWeights: VerificationWeights;
  integrity: FictionalIntegrityRules;
}

export interface FictionalIntegrityRules {
  initialScore: number;
  minimumScore: number;
  maximumScore: number;
  coachApprovedDelta: number;
  selfReportedDelta: number;
  rejectedDelta: number;
}

export interface RoundProgressionResult {
  xpAwarded: number;
  leaguePointsAwarded: number;
  verificationWeight: number;
}

