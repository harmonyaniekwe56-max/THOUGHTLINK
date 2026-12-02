
export class SessionEngine {
  constructor() {
    this.state = "IDLE";
    this.startedAt = null;
    this.pausedAt = null;
    this.totalPausedTime = 0;
    this.session = null;
  }

  start(participant) {
    if (this.state !== "IDLE") {
      throw new Error("A session is already running.");
    }

    this.startedAt = Date.now();
    this.totalPausedTime = 0;
    this.pausedAt = null;

    this.session = {
      participant: participant || "Anonymous",
      sessionType: "FREE_THOUGHT",
      startTime: new Date(this.startedAt).toISOString(),
      endTime: null,
      duration: 0,
      inputSource: "TOUCHSCREEN",
      neuralSensorConnected: false,
      thoughtContentMeasured: false,
      status: "ACTIVE"
    };

    this.state = "ACTIVE";

    return this.getStatus();
  }

  pause() {
    if (this.state !== "ACTIVE") {
      throw new Error("Only active sessions can be paused.");
    }

    this.pausedAt = Date.now();
    this.state = "PAUSED";
    this.session.status = "PAUSED";

    return this.getStatus();
  }

  resume() {
    if (this.state !== "PAUSED") {
      throw new Error("There is no paused session.");
    }

    this.totalPausedTime += Date.now() - this.pausedAt;
    this.pausedAt = null;

    this.state = "ACTIVE";
    this.session.status = "ACTIVE";

    return this.getStatus();
  }

  getDuration() {
    if (!this.startedAt) return 0;

    const currentTime = this.pausedAt || Date.now();

    return Math.max(
      0,
      currentTime - this.startedAt - this.totalPausedTime
    );
  }

  end() {
    if (!["ACTIVE", "PAUSED"].includes(this.state)) {
      throw new Error("No active session to end.");
    }

    const duration = this.getDuration();

    this.session.endTime = new Date().toISOString();
    this.session.duration = duration;
    this.session.status = "COMPLETED";

    this.state = "COMPLETED";

    return {
      ...this.session,
      durationSeconds: Math.floor(duration / 1000)
    };
  }

  getStatus() {
    return {
      state: this.state,
      duration: this.getDuration(),
      sessionType: "FREE_THOUGHT",
      thoughtContentMeasured: false
    };
  }

  reset() {
    this.state = "IDLE";
    this.startedAt = null;
    this.pausedAt = null;
    this.totalPausedTime = 0;
    this.session = null;

    return this.getStatus();
  }
}
