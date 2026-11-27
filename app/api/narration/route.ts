import { NextRequest, NextResponse } from "next/server";
import { createNarration, getElevenLabsConfig } from "@/lib/narration-provider";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "INVALID_JSON", message: "Body harus berupa JSON yang valid." }, { status: 400 }); }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "INVALID_BODY", message: "Data permintaan tidak valid." }, { status: 400 });
  }
  const data = body as Record<string, unknown>;
  const text = typeof data.text === "string" ? data.text.trim() : "";
  const voiceId = typeof data.voiceId === "string" ? data.voiceId.trim() : undefined;

  if (text.length < 2 || text.length > 5000) {
    return NextResponse.json({ error: "INVALID_TEXT", message: "Naskah narator harus berisi 2–5000 karakter." }, { status: 400 });
  }
  if (voiceId && !/^[a-zA-Z0-9_-]{5,128}$/.test(voiceId)) {
    return NextResponse.json({ error: "INVALID_VOICE", message: "Voice ID tidak valid." }, { status: 400 });
  }
  if (!getElevenLabsConfig()) {
    return NextResponse.json({ error: "ELEVENLABS_NOT_CONFIGURED", message: "ElevenLabs belum dikonfigurasi di environment server. Tidak ada audio atau kredit yang dibuat." }, { status: 503 });
  }

  try {
    const audio = await createNarration({ text, voiceId });
    return new NextResponse(audio, {
      status: 200,
      headers: { "Content-Type": "audio/mpeg", "Content-Disposition": 'inline; filename="buatanimasi-narration.mp3"', "Cache-Control": "no-store" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "ELEVENLABS_VOICE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "VOICE_NOT_CONFIGURED", message: "Pilih voice ID atau atur ELEVENLABS_DEFAULT_VOICE_ID." }, { status: 503 });
    }
    return NextResponse.json({ error: "NARRATION_FAILED", message: "ElevenLabs gagal membuat narasi. Periksa konfigurasi dan kuota akun." }, { status: 502 });
  }
}
