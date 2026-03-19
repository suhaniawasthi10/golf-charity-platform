/**
 * DRAWS API ROUTE
 *
 * In Express: app.post('/api/draws', ...) and app.patch('/api/draws', ...)
 * In Next.js: export async function POST() and PATCH() in route.ts
 *
 * The file path IS the URL: /api/draws
 * Each HTTP method gets its own exported function.
 *
 * This route also calculates winners when a draw is published.
 * Prize pool split: 5-match=40%, 4-match=35%, 3-match=25%
 */

import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";
import { sendEmail, drawResultsEmail } from "@/lib/email";

export async function POST(request: Request) {
  const supabase = createAdminClient();
  const body = await request.json();

  const { month, draw_type, drawn_numbers, status, total_prize_pool, jackpot_rollover } = body;

  // Check if a draw already exists for this month
  const { data: existing } = await supabase
    .from("draws")
    .select("id")
    .eq("month", month)
    .single();

  if (existing) {
    return NextResponse.json(
      { error: "A draw already exists for this month" },
      { status: 400 }
    );
  }

  // Create the draw
  const { data: draw, error } = await supabase
    .from("draws")
    .insert({
      month,
      draw_type,
      drawn_numbers,
      status,
      total_prize_pool,
      jackpot_rollover: jackpot_rollover || 0,
      published_at: status === "published" ? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // If published, calculate winners
  if (status === "published") {
    await calculateWinners(supabase, draw.id, drawn_numbers, total_prize_pool, jackpot_rollover || 0);
  }

  return NextResponse.json({ draw });
}

export async function PATCH(request: Request) {
  const supabase = createAdminClient();
  const body = await request.json();

  const { id, status } = body;

  // Get the draw to access its numbers
  const { data: draw } = await supabase
    .from("draws")
    .select("*")
    .eq("id", id)
    .single();

  if (!draw) {
    return NextResponse.json({ error: "Draw not found" }, { status: 404 });
  }

  const { error } = await supabase
    .from("draws")
    .update({
      status,
      published_at: status === "published" ? new Date().toISOString() : draw.published_at,
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // If publishing, calculate winners
  if (status === "published") {
    await calculateWinners(
      supabase,
      draw.id,
      draw.drawn_numbers,
      Number(draw.total_prize_pool),
      Number(draw.jackpot_rollover)
    );
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const supabase = createAdminClient();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const { error } = await supabase.from("draws").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

/**
 * Calculate winners for a published draw.
 *
 * For each user with 5 scores, compare their scores against drawn numbers.
 * Count matches: 3-match, 4-match, or 5-match.
 *
 * Prize split (from PRD Section 07):
 * - 5-match: 40% of pool (jackpot)
 * - 4-match: 35% of pool
 * - 3-match: 25% of pool
 *
 * Split equally among winners in same tier.
 * If no 5-match winner, jackpot rolls over.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function calculateWinners(supabase: any, drawId: string, drawnNumbers: number[], prizePool: number, jackpotRollover: number) {
  // Get all users with exactly 5 scores
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id");

  if (!profiles || profiles.length === 0) return;

  const winners: { userId: string; matchCount: number; matchedNumbers: number[] }[] = [];

  for (const profile of profiles) {
    const { data: scores } = await supabase
      .from("scores")
      .select("score")
      .eq("user_id", profile.id)
      .order("played_date", { ascending: false })
      .limit(5);

    if (!scores || scores.length < 5) continue;

    const userNumbers = scores.map((s: { score: number }) => s.score);
    const matched = userNumbers.filter((n: number) => drawnNumbers.includes(n));

    if (matched.length >= 3) {
      winners.push({
        userId: profile.id,
        matchCount: matched.length,
        matchedNumbers: matched,
      });
    }
  }

  // Calculate prize amounts per tier
  const totalPool = prizePool + jackpotRollover;
  const fiveMatchWinners = winners.filter((w) => w.matchCount === 5);
  const fourMatchWinners = winners.filter((w) => w.matchCount === 4);
  const threeMatchWinners = winners.filter((w) => w.matchCount === 3);

  const fiveMatchPool = totalPool * 0.4;
  const fourMatchPool = totalPool * 0.35;
  const threeMatchPool = totalPool * 0.25;

  // Insert winners
  const winnerRecords = [];

  for (const w of fiveMatchWinners) {
    winnerRecords.push({
      draw_id: drawId,
      user_id: w.userId,
      match_type: 5,
      matched_numbers: w.matchedNumbers,
      prize_amount: fiveMatchPool / fiveMatchWinners.length,
    });
  }

  for (const w of fourMatchWinners) {
    winnerRecords.push({
      draw_id: drawId,
      user_id: w.userId,
      match_type: 4,
      matched_numbers: w.matchedNumbers,
      prize_amount: fourMatchPool / fourMatchWinners.length,
    });
  }

  for (const w of threeMatchWinners) {
    winnerRecords.push({
      draw_id: drawId,
      user_id: w.userId,
      match_type: 3,
      matched_numbers: w.matchedNumbers,
      prize_amount: threeMatchPool / threeMatchWinners.length,
    });
  }

  if (winnerRecords.length > 0) {
    await supabase.from("winners").insert(winnerRecords);
  }

  // If no 5-match winner, update jackpot rollover for next draw
  if (fiveMatchWinners.length === 0) {
    await supabase
      .from("draws")
      .update({ jackpot_rollover: fiveMatchPool })
      .eq("id", drawId);
  }

  // Send email notifications to all users with scores
  const month = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  for (const profile of profiles) {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("email, full_name")
      .eq("id", profile.id)
      .single();

    if (!profileData?.email) continue;

    const { data: scores } = await supabase
      .from("scores")
      .select("score")
      .eq("user_id", profile.id)
      .order("played_date", { ascending: false })
      .limit(5);

    if (!scores || scores.length < 5) continue;

    const userNums = scores.map((s: { score: number }) => s.score);
    const matched = userNums.filter((n: number) => drawnNumbers.includes(n));
    const winner = winnerRecords.find((w) => w.user_id === profile.id);

    const email = drawResultsEmail(
      profileData.full_name || "Golfer",
      month,
      drawnNumbers,
      matched.length,
      winner ? winner.prize_amount : undefined
    );

    await sendEmail({ to: profileData.email, ...email });
  }
}
