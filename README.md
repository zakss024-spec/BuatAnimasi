# BuatAnimasi

AI-powered text-to-3D cartoon animation web app. The initial commit establishes the responsive generator interface and project foundation.

## Product direction
- Prompt-first workflow: story prompt → scene planning → 3D animation generation → MP4 export.
- Default visual direction: original blocky 3D cartoon using simple toy-like geometry.
- Scenes may include multiple characters, NPCs, props, vehicles, environments, camera movement, and ambient effects.
- Free plan target: 5 successful generations per account.
- Owner Limited: privileged owner role with separately configurable generation limits.
- Prompt-based follow-up edits should preserve character and world consistency.

## Current implementation status
The current app contains a responsive dark studio interface, prompt entry, visual-style selection, aspect-ratio and duration controls, example prompts, a demo scene illustration, and a clearly marked output placeholder.

**Video generation is not connected yet.** The interface now calls `POST /api/generations`; until a real provider adapter is configured, the API returns `503 PROVIDER_NOT_CONFIGURED` and does not deduct credits or pretend a render has started.

## Backend foundation added
- `POST /api/generations` validates prompt length, style, aspect ratio and duration.
- `lib/animation-provider.ts` defines a vendor-neutral provider interface. It intentionally returns no provider until a real service is selected.
- `supabase/migrations/0001_accounts_credits_jobs.sql` creates profiles, generation jobs, a credit ledger, signup grant of five credits, and row-level security. Client-side users cannot directly edit their role or credit balance.
- `.env.example` documents server-side configuration placeholders. Never expose the Supabase service-role key or provider secret in browser code.
- `.github/workflows/ci.yml` runs TypeScript validation and a production build on pushes and pull requests.

## Stack
- Next.js 15 + React 19 + TypeScript
- Three.js / React Three Fiber dependencies for the upcoming 3D preview layer
- Lucide icons

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Next engineering milestones
1. Add authentication and persistent user profiles.
2. Implement a server-side credit ledger and owner-role authorization. Never trust client-side role or credit values.
3. Add an adapter for a genuine text-to-video or 3D animation generation service.
4. Implement asynchronous generation jobs, status polling, retries, and secure output storage.
5. Add character/world consistency references and prompt-based follow-up generation.
6. Add MP4 export and generation history.

Keep provider API keys only in server-side environment variables, never in browser code.


## ElevenLabs narration
The server-side narration integration is scaffolded:
- `GET /api/narration/voices` returns the connected workspace's available voice names and IDs.
- `POST /api/narration` accepts `{ "text": "...", "voiceId": "..." }` and returns MP3 audio.
- The default model is `eleven_multilingual_v2`; a selected voice ID may be supplied per request or through `ELEVENLABS_DEFAULT_VOICE_ID`.
- Configure `ELEVENLABS_API_KEY` and optionally `ELEVENLABS_DEFAULT_VOICE_ID` as server-only environment variables in the deployment platform. Never use a `NEXT_PUBLIC_` prefix for secrets.

The ElevenLabs ChatGPT connection is separate from the website's server credentials. It can be used inside ChatGPT, but the deployed website needs its own API key configured securely. The narration endpoints are not yet connected to the animation render pipeline; they provide the backend foundation for that next step.
