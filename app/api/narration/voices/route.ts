import { NextResponse } from "next/server";
import { getElevenLabsConfig } from "@/lib/narration-provider";

export const runtime = "nodejs";

export async function GET() {
  const config = getElevenLabsConfig();
  if (!config) return NextResponse.json({ error: "ELEVENLABS_NOT_CONFIGURED", message: "ElevenLabs belum dikonfigurasi di server." }, { status: 503 });

  try {
    const response = await fetch("https://api.elevenlabs.io/v1/voices", {
      headers: { "xi-api-key": config.apiKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) return NextResponse.json({ error: "VOICE_LIST_FAILED", message: "Daftar suara ElevenLabs tidak dapat dimuat." }, { status: 502 });
    const data = await response.json() as { voices?: Array<{ voice_id: string; name: string; category?: string; labels?: Record<string, string> }> };
    return NextResponse.json({ voices: (data.voices || []).map(({ voice_id, name, category, labels }) => ({ voiceId: voice_id, name, category, labels })) });
  } catch {
    return NextResponse.json({ error: "VOICE_LIST_FAILED", message: "Tidak dapat menghubungi ElevenLabs." }, { status: 502 });
  }
}
