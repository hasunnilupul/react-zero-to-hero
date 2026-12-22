// percent: how many users out of 100 get the feature.
export type Flags = Record<string, { percent: number }>;

// The same user always gets the same number, so a feature does not flicker on and off.
export function bucketOf(userId: string, flag: string): number {
  let hash = 0;
  for (const char of `${flag}:${userId}`) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash % 100;
}

export function isEnabled(flags: Flags, flag: string, userId: string): boolean {
  const percent = flags[flag]?.percent ?? 0; // unknown flags are off
  return bucketOf(userId, flag) < percent;
}

// Flags live outside the bundle, so changing one needs no deploy.
export async function loadFlags(): Promise<Flags> {
  try {
    const response = await fetch('/flags.json', { signal: AbortSignal.timeout(2000) });
    return response.ok ? await response.json() : {};
  } catch {
    return {}; // never let a flag service take the app down
  }
}
