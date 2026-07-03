import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  applyMissionCompletion,
  applyPenalty,
  applyPenaltyToIntegrity,
  applyRoundProgression,
  applyVerificationToIntegrity,
  approveRound,
  calculateRoundProgression,
  createIntegrityProfile,
  createProgressionProfile,
  isMissionComplete,
  rankPlayers,
  rankTeams,
  rejectRound,
  validateModel,
  type Coach,
  type Mission,
  type PenaltyEvent,
  type Player,
  type ProgressionProfile,
  type Round,
  type Team
} from "../src/index.js";
import { runThreeHoleDemo } from "../examples/three-hole-demo/demo.js";

const player: Player = {
  id: "player_casey_brooks",
  displayName: "Casey Brooks",
  academyId: "academy_northwind",
  teamId: "team_falcons",
  joinedAt: "2026-01-10T10:00:00.000Z"
};

const coach: Coach = {
  id: "coach_jordan_lee",
  displayName: "Jordan Lee",
  academyId: "academy_northwind",
  specialties: ["putting"]
};

const baseRound: Round = {
  id: "round_test_1",
  playerId: player.id,
  courseId: "course_demo_links",
  occurredAt: "2026-03-05T15:30:00.000Z",
  holeScores: [
    { holeId: "demo_hole_1", strokes: 4 },
    { holeId: "demo_hole_2", strokes: 5 },
    { holeId: "demo_hole_3", strokes: 6 }
  ],
  verification: {
    status: "self_reported",
    submittedAt: "2026-03-05T16:10:00.000Z"
  }
};

test("valid and invalid model data is detected by JSON Schema", () => {
  assert.equal(validateModel("player", player).valid, true);
  assert.equal(validateModel("player", { ...player, displayName: "" }).valid, false);
  assert.equal(validateModel("hole", { id: "hole_bad", number: 1, par: 6 }).valid, false);
});

test("build emits package-exported JSON Schema files", async () => {
  const packageJson = JSON.parse(await readFile(resolve("package.json"), "utf8")) as {
    exports: Record<string, unknown>;
  };
  const playerSchemaJson = JSON.parse(await readFile(resolve("dist/schemas/player.json"), "utf8")) as {
    $id?: string;
    required?: string[];
  };

  assert.equal(packageJson.exports["./schemas/*"], "./dist/schemas/*.json");
  assert.equal(playerSchemaJson.$id, "https://schemas.caddieos.dev/gamification/player.schema.json");
  assert.equal(playerSchemaJson.required?.includes("displayName"), true);
});

test("XP calculations allocate XP and XP never decreases", () => {
  const profile = createProgressionProfile(player.id);
  const updated = applyRoundProgression(profile, baseRound);
  const penalized = applyPenalty(updated, {
    id: "penalty_1",
    playerId: player.id,
    reason: "Fictional late submission",
    leaguePointDelta: -6,
    integrityDelta: -3,
    createdAt: "2026-03-06T00:00:00.000Z"
  });

  assert.equal(updated.totalXp > profile.totalXp, true);
  assert.equal(penalized.totalXp, updated.totalXp);
});

test("League Points remain separate from XP", () => {
  const result = calculateRoundProgression(baseRound);
  assert.notEqual(result.xpAwarded, result.leaguePointsAwarded);

  const updated = applyRoundProgression(createProgressionProfile(player.id), baseRound);
  assert.notEqual(updated.totalXp, updated.leaguePoints);
});

test("self-reported rounds use lower weighting than coach-approved rounds", () => {
  const selfReported = calculateRoundProgression(baseRound);
  const approved = calculateRoundProgression(approveRound(baseRound, coach, "2026-03-05T18:00:00.000Z"));

  assert.equal(selfReported.verificationWeight < approved.verificationWeight, true);
  assert.equal(selfReported.leaguePointsAwarded < approved.leaguePointsAwarded, true);
  assert.equal(approved.xpAwarded > selfReported.xpAwarded, true);
});

test("coach approval and rejection update verification status", () => {
  const approved = approveRound(baseRound, coach, "2026-03-05T18:00:00.000Z");
  const rejected = rejectRound(baseRound, coach, "2026-03-05T18:00:00.000Z", "Fictional rejection");

  assert.equal(approved.verification.status, "coach_approved");
  assert.equal(approved.verification.coachId, coach.id);
  assert.equal(rejected.verification.status, "rejected");
});

test("mission completion awards XP and League Points once", () => {
  const mission: Mission = {
    id: "mission_complete_round",
    title: "Complete a fictional round",
    description: "Demo mission",
    rewardXp: 25,
    rewardLeaguePoints: 10,
    criteria: { type: "complete_round" }
  };

  const profile = createProgressionProfile(player.id);
  const once = applyMissionCompletion(profile, mission);
  const twice = applyMissionCompletion(once, mission);

  assert.equal(isMissionComplete(mission, baseRound), true);
  assert.equal(once.totalXp, 25);
  assert.equal(once.leaguePoints, 10);
  assert.equal(twice.totalXp, once.totalXp);
});

test("penalty processing changes League Points and bounded Integrity Score", () => {
  const penalty: PenaltyEvent = {
    id: "penalty_boundary",
    playerId: player.id,
    reason: "Fictional score correction",
    leaguePointDelta: -100,
    integrityDelta: -500,
    createdAt: "2026-03-06T00:00:00.000Z"
  };

  const progression = applyPenalty({ ...createProgressionProfile(player.id), leaguePoints: 25 }, penalty);
  const integrity = applyPenaltyToIntegrity(createIntegrityProfile(player.id), penalty);

  assert.equal(progression.leaguePoints, -75);
  assert.equal(integrity.score, 0);
});

test("verification updates Integrity Score boundaries", () => {
  const start = createIntegrityProfile(player.id);
  const approved = applyVerificationToIntegrity(start, approveRound(baseRound, coach, "2026-03-05T18:00:00.000Z").verification);
  const rejected = applyVerificationToIntegrity({ ...approved, score: 3 }, rejectRound(baseRound, coach, "2026-03-05T18:00:00.000Z", "Fictional").verification);

  assert.equal(approved.score > start.score, true);
  assert.equal(rejected.score, 0);
});

test("rankings order players and teams by League Points", () => {
  const profiles: ProgressionProfile[] = [
    { ...createProgressionProfile("player_a"), leaguePoints: 15 },
    { ...createProgressionProfile("player_b"), leaguePoints: 35 }
  ];
  const teams: Team[] = [
    { id: "team_falcons", name: "Northwind Falcons" },
    { id: "team_eagles", name: "Coastal Eagles" }
  ];

  const playerRankings = rankPlayers(profiles, { player_a: "Alex Morgan", player_b: "Taylor Reed" });
  const teamRankings = rankTeams(teams, profiles, { player_a: "team_falcons", player_b: "team_eagles" });

  assert.equal(playerRankings[0]?.displayName, "Taylor Reed");
  assert.equal(teamRankings[0]?.displayName, "Coastal Eagles");
});

test("fictional demo executes end-to-end", () => {
  const result = runThreeHoleDemo();

  assert.equal(result.academy, "Northwind Golf Academy");
  assert.equal(result.course, "Demo Links Course");
  assert.equal(result.coachApprovalStatus, "coach_approved");
  assert.equal(result.progression.totalXp > 0, true);
  assert.equal(result.progression.leaguePoints > 0, true);
  assert.equal(result.teamRankings.length, 2);
});
