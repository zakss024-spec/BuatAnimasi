export type AnimationRequest = {
  prompt: string;
  style: "blocky-3d" | "simple-3d" | "cute-cartoon" | "low-poly";
  aspectRatio: "9:16" | "16:9" | "1:1";
  durationSeconds: 10 | 15 | 30;
};

export type AnimationJob = {
  id: string;
  status: "queued" | "processing" | "succeeded" | "failed";
  outputUrl?: string;
};

export interface AnimationProvider {
  createAnimation(input: AnimationRequest): Promise<AnimationJob>;
}

/** Provider adapter boundary. Never fabricate a job or a fake MP4 URL. */
export function getAnimationProvider(): AnimationProvider | null {
  // A real vendor adapter will be installed after the generation provider is selected.
  return null;
}
