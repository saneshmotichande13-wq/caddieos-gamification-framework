import type { Mission, Round, Scorecard } from "../models/types.js";

export function isMissionComplete(mission: Mission, round: Round, scorecard?: Scorecard): boolean {
  if (mission.criteria.type === "complete_round") return round.holeScores.length > 0;
  if (mission.criteria.type === "coach_verified_round") return round.verification.status === "coach_approved";
  if (mission.criteria.type === "score_at_or_below") {
    return scorecard != null && mission.criteria.target != null && scorecard.totalStrokes <= mission.criteria.target;
  }
  return false;
}

export function assignMission(playerId: string, mission: Mission): { playerId: string; missionId: string; assignedAt: string } {
  return {
    playerId,
    missionId: mission.id,
    assignedAt: new Date().toISOString()
  };
}

