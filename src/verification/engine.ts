import type { Coach, Round, RoundVerification } from "../models/types.js";

export function createSelfReportedVerification(submittedAt: string, note?: string): RoundVerification {
  return { status: "self_reported", submittedAt, note };
}

export function approveRound(round: Round, coach: Coach, approvedAt: string, note?: string): Round {
  return {
    ...round,
    verification: {
      status: "coach_approved",
      submittedAt: round.verification.submittedAt,
      coachId: coach.id,
      approvedAt,
      note
    }
  };
}

export function rejectRound(round: Round, coach: Coach, approvedAt: string, note: string): Round {
  return {
    ...round,
    verification: {
      status: "rejected",
      submittedAt: round.verification.submittedAt,
      coachId: coach.id,
      approvedAt,
      note
    }
  };
}

