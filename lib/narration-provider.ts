export type NarrationRequest = { text: string; voiceId?: string };

const API_BASE = "https://api.elevenlabs.io/v1";

export function getElevenLabsConfig() {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const defaultVoiceId = process.env.ELEVENLABS_DEFAULT_VOICE_ID;
  if (!apiKey) return null;
  return { apiKey, defaultVoiceId };
}

export async function createNarration(input: NarrationRequest): Promise<ArrayBuffer> {
  const config = getElevenLabsConfig();
  if (!config) throw new Error("ELEVENLABS_NOT_CONFIGURED");
  const voiceId = input.voiceId || config.defaultVoiceId;
  if (!voiceId) throw new Error("ELEVENLABS_VOICE_NOT_CONFIGURED");

  const response = await fetch(`${API_BASE}/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": config.apiKey, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({
      text: input.text,
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.25, use_speaker_boost: true },
    }),
    cache: "no-store",
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`ELEVENLABS_UPSTREAM_${response.status}: ${detail.slice(0, 300)}`);
  }
  return response.arrayBuffer();
}
