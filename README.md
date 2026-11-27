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

**Video generation is not connected yet.** The interface does not pretend to render a video or deduct credits. A genuine generation provider and backend must be integrated before Generate can create downloadable MP4 files.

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
