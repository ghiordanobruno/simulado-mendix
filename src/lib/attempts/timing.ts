type TimeValue = Date | string | number;

export interface AttemptTimingInput {
  startedAt: TimeValue;
  pausedAt?: TimeValue | null;
  pausedDurationSeconds?: number | null;
  durationLimitMinutes?: number | null;
}

function toTimestamp(value: TimeValue) {
  const timestamp = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function toSeconds(value?: number | null) {
  return Math.max(0, Math.floor(value ?? 0));
}

export function getAttemptPausedDurationSeconds(attempt: AttemptTimingInput, now: TimeValue = Date.now()) {
  const previousPausedSeconds = toSeconds(attempt.pausedDurationSeconds);
  if (!attempt.pausedAt) return previousPausedSeconds;

  const currentPauseSeconds = Math.floor((toTimestamp(now) - toTimestamp(attempt.pausedAt)) / 1000);
  return previousPausedSeconds + Math.max(0, currentPauseSeconds);
}

export function getAttemptActiveElapsedSeconds(attempt: AttemptTimingInput, now: TimeValue = Date.now()) {
  const runningUntil = attempt.pausedAt ? attempt.pausedAt : now;
  const wallElapsedSeconds = Math.floor((toTimestamp(runningUntil) - toTimestamp(attempt.startedAt)) / 1000);
  return Math.max(0, wallElapsedSeconds - toSeconds(attempt.pausedDurationSeconds));
}

export function getAttemptTimerSeconds(attempt: AttemptTimingInput, now: TimeValue = Date.now()) {
  const activeElapsedSeconds = getAttemptActiveElapsedSeconds(attempt, now);
  if (!attempt.durationLimitMinutes) return activeElapsedSeconds;

  return Math.max(0, attempt.durationLimitMinutes * 60 - activeElapsedSeconds);
}
