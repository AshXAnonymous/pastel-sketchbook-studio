export const progressProfiles = {
  github: "AshXAnonymous",
  leetcode: "AshXAnonymous",
};

export const progressRefreshMs = 5 * 60 * 1000;
export const progressCacheMs = 60 * 1000;
export const dayMs = 24 * 60 * 60 * 1000;

export function utcDate(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

export function mergeProgress(previous, next) {
  if (!previous) return next;
  if (previous.updatedAt > next.updatedAt) {
    return { ...previous, stale: true };
  }
  if (!next.partial) return next;

  const available = Object.entries(next).filter(([, value]) => value != null);
  return { ...previous, stale: false, ...Object.fromEntries(available) };
}
