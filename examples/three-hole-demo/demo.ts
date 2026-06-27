import { readFileSync } from "node:fs";
import {
  applyMissionCompletion,
  applyRoundProgression,
  applyVerificationToIntegrity,
  approveRound,
  assertValidModel,
  createIntegrityProfile,
  createProgressionProfile,
  isMissionComplete,
  rankTeams,
  type Academy,
  type Coach,
  type Course,
  type Mission,
  type Player,
  type Round,
  type Scorecard
} from "../../src/index.js";

function readExample<T>(name: string): T {
  const sourceCandidate = new URL(`../${name}`, import.meta.url);
  const compiledCandidate = new URL(`../../../examples/${name}`, import.meta.url);
  for (const candidate of [sourceCandidate, compiledCandidate]) {
    try {
      return JSON.parse(readFileSync(candidate, "utf8")) as T;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") throw error;
    }
  }
  throw new Error(`Example fixture not found: ${name}`);
}

export function runThreeHoleDemo() {
  const academy = readExample<Academy>("fictional-academy.json");
  const course = readExample<Course>("fictional-course.json");
  const player = readExample<Player>("fictional-player.json");
  const coach = readExample<Coach>("fictional-coach.json");
  const selfReportedRound = readExample<Round>("fictional-round.json");

  const mission: Mission = {
    id: "mission_first_three",
    title: "Finish the three-hole starter loop",
    description: "Complete all three fictional demo holes and submit the round.",
    rewardXp: 35,
    rewardLeaguePoints: 12,
    criteria: { type: "complete_round" }
  };

  const scorecard: Scorecard = {
    id: "scorecard_demo_round",
    roundId: selfReportedRound.id,
    playerId: player.id,
    courseId: course.id,
    totalStrokes: selfReportedRound.holeScores.reduce((sum, hole) => sum + hole.strokes, 0),
    holesCompleted: selfReportedRound.holeScores.length
  };

  assertValidModel("academy", academy);
  assertValidModel("course", course);
  assertValidModel("player", player);
  assertValidModel("coach", coach);
  assertValidModel("round", selfReportedRound);
  assertValidModel("mission", mission);
  assertValidModel("scorecard", scorecard);

  let progression = createProgressionProfile(player.id);
  let integrity = createIntegrityProfile(player.id);

  const assignedMission = { playerId: player.id, missionId: mission.id };
  progression = applyRoundProgression(progression, selfReportedRound);
  integrity = applyVerificationToIntegrity(integrity, selfReportedRound.verification);

  const coachApprovedRound = approveRound(
    { ...selfReportedRound, id: "round_demo_coach_approved" },
    coach,
    "2026-03-05T18:00:00.000Z",
    "Fictional approval after coach review."
  );

  progression = applyRoundProgression(progression, coachApprovedRound);
  integrity = applyVerificationToIntegrity(integrity, coachApprovedRound.verification);

  if (isMissionComplete(mission, coachApprovedRound, scorecard)) {
    progression = applyMissionCompletion(progression, mission);
  }

  const rivalProfile = {
    ...createProgressionProfile("player_taylor_reed"),
    leaguePoints: 18,
    totalXp: 60,
    level: 1
  };

  const rankings = rankTeams(
    academy.teams,
    [progression, rivalProfile],
    {
      [player.id]: "team_falcons",
      player_taylor_reed: "team_eagles"
    }
  );

  return {
    academy: academy.name,
    player: player.displayName,
    coach: coach.displayName,
    course: course.name,
    assignedMission,
    selfReportedWeightApplied: true,
    coachApprovalStatus: coachApprovedRound.verification.status,
    scorecard,
    progression,
    integrity,
    teamRankings: rankings
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(runThreeHoleDemo(), null, 2));
}
