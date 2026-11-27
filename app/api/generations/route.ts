import { NextRequest, NextResponse } from "next/server";
import { getAnimationProvider, type AnimationRequest } from "@/lib/animation-provider";

export const runtime = "nodejs";

const styles = ["blocky-3d", "simple-3d", "cute-cartoon", "low-poly"] as const;
const ratios = ["9:16", "16:9", "1:1"] as const;
const durations = [10, 15, 30] as const;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON", message: "Body harus berupa JSON yang valid." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "INVALID_BODY", message: "Data permintaan tidak valid." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const prompt = typeof data.prompt === "string" ? data.prompt.trim() : "";
  const style = data.style;
  const aspectRatio = data.aspectRatio;
  const durationSeconds = data.durationSeconds;

  if (prompt.length < 12 || prompt.length > 4000) {
    return NextResponse.json({ error: "INVALID_PROMPT", message: "Prompt harus berisi 12–4000 karakter." }, { status: 400 });
  }
  if (!styles.includes(style as (typeof styles)[number])) {
    return NextResponse.json({ error: "INVALID_STYLE", message: "Gaya animasi tidak dikenal." }, { status: 400 });
  }
  if (!ratios.includes(aspectRatio as (typeof ratios)[number])) {
    return NextResponse.json({ error: "INVALID_RATIO", message: "Rasio video tidak didukung." }, { status: 400 });
  }
  if (!durations.includes(durationSeconds as (typeof durations)[number])) {
    return NextResponse.json({ error: "INVALID_DURATION", message: "Durasi video tidak didukung." }, { status: 400 });
  }

  const provider = getAnimationProvider();
  if (!provider) {
    return NextResponse.json({
      error: "PROVIDER_NOT_CONFIGURED",
      message: "Mesin AI animasi belum dihubungkan. Tidak ada kredit yang dipotong.",
    }, { status: 503 });
  }

  try {
    const job = await provider.createAnimation({
      prompt,
      style: style as AnimationRequest["style"],
      aspectRatio: aspectRatio as AnimationRequest["aspectRatio"],
      durationSeconds: durationSeconds as AnimationRequest["durationSeconds"],
    });
    return NextResponse.json({ job }, { status: 202 });
  } catch {
    return NextResponse.json({ error: "GENERATION_SUBMISSION_FAILED", message: "Permintaan animasi gagal dikirim. Silakan coba lagi." }, { status: 502 });
  }
}
