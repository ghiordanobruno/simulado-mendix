import { describe, expect, it } from "vitest";
import { getAttemptActiveElapsedSeconds, getAttemptPausedDurationSeconds, getAttemptTimerSeconds } from "@/lib/attempts/timing";

describe("attempt timing", () => {
  it("counts active elapsed time while running", () => {
    expect(
      getAttemptActiveElapsedSeconds(
        { startedAt: "2026-09-18T10:00:00.000Z", pausedDurationSeconds: 30 },
        "2026-09-18T10:02:00.000Z"
      )
    ).toBe(90);
  });

  it("freezes active elapsed time while paused", () => {
    expect(
      getAttemptActiveElapsedSeconds(
        {
          startedAt: "2026-09-18T10:00:00.000Z",
          pausedAt: "2026-09-18T10:01:10.000Z",
          pausedDurationSeconds: 20
        },
        "2026-09-18T10:05:00.000Z"
      )
    ).toBe(50);
  });

  it("includes the current pause in total paused seconds", () => {
    expect(
      getAttemptPausedDurationSeconds(
        {
          startedAt: "2026-09-18T10:00:00.000Z",
          pausedAt: "2026-09-18T10:03:00.000Z",
          pausedDurationSeconds: 45
        },
        "2026-09-18T10:04:15.000Z"
      )
    ).toBe(120);
  });

  it("returns remaining time for timed attempts", () => {
    expect(
      getAttemptTimerSeconds(
        {
          startedAt: "2026-09-18T10:00:00.000Z",
          durationLimitMinutes: 2,
          pausedDurationSeconds: 15
        },
        "2026-09-18T10:01:00.000Z"
      )
    ).toBe(75);
  });
});
