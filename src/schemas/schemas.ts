export const idPattern = "^[a-zA-Z0-9][a-zA-Z0-9_-]{1,80}$";

const id = { type: "string", pattern: idPattern };
const isoDate = { type: "string", minLength: 10 };
const nonNegative = { type: "number", minimum: 0 };

export const playerSchema = {
  $id: "https://schemas.caddieos.dev/gamification/player.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "displayName", "academyId", "joinedAt"],
  properties: {
    id,
    displayName: { type: "string", minLength: 1 },
    academyId: id,
    teamId: id,
    joinedAt: isoDate,
    isJunior: { type: "boolean" }
  }
} as const;

export const coachSchema = {
  $id: "https://schemas.caddieos.dev/gamification/coach.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "displayName", "academyId", "specialties"],
  properties: {
    id,
    displayName: { type: "string", minLength: 1 },
    academyId: id,
    specialties: { type: "array", items: { type: "string" } }
  }
} as const;

export const teamSchema = {
  $id: "https://schemas.caddieos.dev/gamification/team.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "name"],
  properties: {
    id,
    name: { type: "string", minLength: 1 }
  }
} as const;

export const academySchema = {
  $id: "https://schemas.caddieos.dev/gamification/academy.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "name", "teams", "createdAt"],
  properties: {
    id,
    name: { type: "string", minLength: 1 },
    teams: { type: "array", items: teamSchema },
    createdAt: isoDate
  }
} as const;

export const holeSchema = {
  $id: "https://schemas.caddieos.dev/gamification/hole.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "number", "par"],
  properties: {
    id,
    number: { type: "integer", minimum: 1, maximum: 36 },
    par: { enum: [3, 4, 5] },
    displayName: { type: "string" },
    demoLengthYards: { type: "integer", minimum: 60, maximum: 700 }
  }
} as const;

export const courseSchema = {
  $id: "https://schemas.caddieos.dev/gamification/course.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "name", "holes"],
  properties: {
    id,
    name: { type: "string", minLength: 1 },
    holes: { type: "array", minItems: 1, items: holeSchema }
  }
} as const;

export const roundVerificationSchema = {
  $id: "https://schemas.caddieos.dev/gamification/round-verification.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["status", "submittedAt"],
  properties: {
    status: { enum: ["self_reported", "coach_approved", "rejected"] },
    submittedAt: isoDate,
    coachId: id,
    approvedAt: isoDate,
    note: { type: "string" }
  }
} as const;

export const roundHoleScoreSchema = {
  type: "object",
  additionalProperties: false,
  required: ["holeId", "strokes"],
  properties: {
    holeId: id,
    strokes: { type: "integer", minimum: 1, maximum: 20 },
    putts: { type: "integer", minimum: 0, maximum: 10 },
    fairwayHit: { type: "boolean" },
    greenInRegulation: { type: "boolean" }
  }
} as const;

export const roundSchema = {
  $id: "https://schemas.caddieos.dev/gamification/round.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "playerId", "courseId", "occurredAt", "holeScores", "verification"],
  properties: {
    id,
    playerId: id,
    courseId: id,
    occurredAt: isoDate,
    holeScores: { type: "array", minItems: 1, items: roundHoleScoreSchema },
    verification: roundVerificationSchema,
    missionIds: { type: "array", items: id }
  }
} as const;

export const scorecardSchema = {
  $id: "https://schemas.caddieos.dev/gamification/scorecard.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "roundId", "playerId", "courseId", "totalStrokes", "holesCompleted"],
  properties: {
    id,
    roundId: id,
    playerId: id,
    courseId: id,
    totalStrokes: { type: "integer", minimum: 1 },
    holesCompleted: { type: "integer", minimum: 1, maximum: 36 }
  }
} as const;

export const missionSchema = {
  $id: "https://schemas.caddieos.dev/gamification/mission.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "title", "description", "rewardXp", "rewardLeaguePoints", "criteria"],
  properties: {
    id,
    title: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    rewardXp: nonNegative,
    rewardLeaguePoints: nonNegative,
    criteria: {
      type: "object",
      additionalProperties: false,
      required: ["type"],
      properties: {
        type: { enum: ["complete_round", "coach_verified_round", "score_at_or_below", "practice_task"] },
        target: { type: "number" }
      }
    }
  }
} as const;

export const achievementSchema = {
  $id: "https://schemas.caddieos.dev/gamification/achievement.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "title", "description", "xpAward"],
  properties: {
    id,
    title: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    xpAward: nonNegative
  }
} as const;

export const rankingEntrySchema = {
  $id: "https://schemas.caddieos.dev/gamification/ranking-entry.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["displayName", "leaguePoints", "rank"],
  properties: {
    playerId: id,
    teamId: id,
    displayName: { type: "string", minLength: 1 },
    leaguePoints: { type: "number" },
    rank: { type: "integer", minimum: 1 }
  }
} as const;

export const progressionProfileSchema = {
  $id: "https://schemas.caddieos.dev/gamification/progression-profile.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["playerId", "totalXp", "level", "leaguePoints", "completedMissionIds", "achievementIds"],
  properties: {
    playerId: id,
    totalXp: nonNegative,
    level: { type: "integer", minimum: 1 },
    leaguePoints: { type: "number" },
    completedMissionIds: { type: "array", items: id },
    achievementIds: { type: "array", items: id }
  }
} as const;

export const integrityProfileSchema = {
  $id: "https://schemas.caddieos.dev/gamification/integrity-profile.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["playerId", "score", "notes"],
  properties: {
    playerId: id,
    score: { type: "number", minimum: 0, maximum: 100 },
    notes: { type: "array", items: { type: "string" } }
  }
} as const;

export const penaltyEventSchema = {
  $id: "https://schemas.caddieos.dev/gamification/penalty-event.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "playerId", "reason", "leaguePointDelta", "integrityDelta", "createdAt"],
  properties: {
    id,
    playerId: id,
    reason: { type: "string", minLength: 1 },
    leaguePointDelta: { type: "number", maximum: 0 },
    integrityDelta: { type: "number", maximum: 0 },
    createdAt: isoDate
  }
} as const;

export const rewardEventSchema = {
  $id: "https://schemas.caddieos.dev/gamification/reward-event.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "playerId", "reason", "xpDelta", "leaguePointDelta", "createdAt"],
  properties: {
    id,
    playerId: id,
    reason: { type: "string", minLength: 1 },
    xpDelta: nonNegative,
    leaguePointDelta: nonNegative,
    createdAt: isoDate
  }
} as const;

export const trainingTemplateSchema = {
  $id: "https://schemas.caddieos.dev/gamification/training-template.schema.json",
  type: "object",
  additionalProperties: false,
  required: ["id", "title", "focusArea", "drill", "recommendedMinutes"],
  properties: {
    id,
    title: { type: "string", minLength: 1 },
    focusArea: { type: "string", minLength: 1 },
    drill: { type: "string", minLength: 1 },
    recommendedMinutes: { type: "integer", minimum: 1, maximum: 240 }
  }
} as const;

export const modelSchemas = {
  player: playerSchema,
  coach: coachSchema,
  academy: academySchema,
  course: courseSchema,
  hole: holeSchema,
  round: roundSchema,
  scorecard: scorecardSchema,
  mission: missionSchema,
  achievement: achievementSchema,
  team: teamSchema,
  rankingEntry: rankingEntrySchema,
  progressionProfile: progressionProfileSchema,
  integrityProfile: integrityProfileSchema,
  roundVerification: roundVerificationSchema,
  penaltyEvent: penaltyEventSchema,
  rewardEvent: rewardEventSchema,
  trainingTemplate: trainingTemplateSchema
} as const;

export type ModelSchemaName = keyof typeof modelSchemas;

