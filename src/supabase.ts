import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vgsrellqzjrezezgcobw.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZnc3JlbGxxempyZXplemdjb2J3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1MTgzOTYsImV4cCI6MjA4ODA5NDM5Nn0.iyJRu5Vu1CoLORBqoGKmUYu1N7876vNNjuuVI4Xt000";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface Fixture {
  id: number;
  gameweek: number;
  home_team: string;
  away_team: string;
  home_goals: number | null;
  away_goals: number | null;
  kickoff: string;
  status: "scheduled" | "live" | "finished" | "postponed";
  season: string;
}

export interface Pundit {
  id: string;
  name: string;
  emoji: string | null;
}

export interface PunditPrediction {
  id: number;
  pundit_id: string;
  fixture_id: number;
  home_score: number;
  away_score: number;
  reasoning: string | null;
}

export interface LeaderboardEntry {
  id: string;
  display_name: string | null;
  total_points: number;
  exact_scores: number;
  correct_results: number;
  rank: number;
}

export async function getCurrentGameweek(): Promise<number> {
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("fixtures")
    .select("gameweek")
    .eq("season", "2025-26")
    .eq("status", "scheduled")
    .gt("kickoff", now)
    .order("gameweek", { ascending: true })
    .limit(1);

  if (data && data.length > 0) return data[0].gameweek;

  const { data: last } = await supabase
    .from("fixtures")
    .select("gameweek")
    .eq("season", "2025-26")
    .order("gameweek", { ascending: false })
    .limit(1);

  return last?.[0]?.gameweek || 1;
}

export async function getFixtures(gw: number): Promise<Fixture[]> {
  const { data } = await supabase
    .from("fixtures")
    .select("*")
    .eq("gameweek", gw)
    .eq("season", "2025-26")
    .order("kickoff");
  return (data || []) as Fixture[];
}

export async function getLeaderboard(limit = 10): Promise<LeaderboardEntry[]> {
  const { data } = await supabase
    .from("leaderboard")
    .select("*")
    .order("total_points", { ascending: false })
    .limit(limit);
  return (data || []) as LeaderboardEntry[];
}

export async function getPundits(): Promise<Pundit[]> {
  const { data } = await supabase.from("pundits").select("id, name, emoji");
  return (data || []) as Pundit[];
}

export async function getPunditPredictions(
  gw: number
): Promise<(PunditPrediction & { fixture: Fixture })[]> {
  const { data } = await supabase
    .from("pundit_predictions")
    .select("*, fixture:fixtures(*)")
    .eq("fixture.gameweek", gw)
    .eq("fixture.season", "2025-26");
  return ((data || []).filter((p: any) => p.fixture !== null)) as any;
}
