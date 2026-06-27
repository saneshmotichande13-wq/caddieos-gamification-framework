import type { ProgressionProfile, RankingEntry, Team } from "../models/types.js";

export function rankPlayers(
  profiles: ProgressionProfile[],
  displayNames: Record<string, string>
): RankingEntry[] {
  return profiles
    .map((profile) => ({
      playerId: profile.playerId,
      displayName: displayNames[profile.playerId] ?? profile.playerId,
      leaguePoints: profile.leaguePoints,
      rank: 0
    }))
    .sort((a, b) => b.leaguePoints - a.leaguePoints)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export function rankTeams(
  teams: Team[],
  profiles: ProgressionProfile[],
  playerTeamIds: Record<string, string>
): RankingEntry[] {
  const totals = new Map<string, number>();
  for (const team of teams) totals.set(team.id, 0);
  for (const profile of profiles) {
    const teamId = playerTeamIds[profile.playerId];
    if (teamId) totals.set(teamId, (totals.get(teamId) ?? 0) + profile.leaguePoints);
  }

  return teams
    .map((team) => ({
      teamId: team.id,
      displayName: team.name,
      leaguePoints: totals.get(team.id) ?? 0,
      rank: 0
    }))
    .sort((a, b) => b.leaguePoints - a.leaguePoints)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

