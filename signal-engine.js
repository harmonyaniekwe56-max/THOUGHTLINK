
/*
  THOUGHTLINK — VYRA TECHNOLOGIES
  Phase 4: Experimental Signal Engine

  IMPORTANT:
  These are simulated values, not real body measurements.
*/

export class SignalEngine {

  constructor() {
    this.history = [];
  }

  generateSample() {
    const sample = {
      eda: Number((2 + Math.random() * 5).toFixed(2)),
      pulse: Math.floor(65 + Math.random() * 45),
      temperature: Number((32 + Math.random() * 4).toFixed(2)),
      timestamp: Date.now()
    };

    this.history.push(sample);

    if (this.history.length > 30) {
      this.history.shift();
    }

    return sample;
  }

  analyse(sample) {
    let observations = [];

    if (sample.pulse > 100) {
      observations.push("Elevated simulated pulse reading");
    } else {
      observations.push("Pulse reading within the demo's comparison range");
    }

    if (sample.eda > 5) {
      observations.push("Higher simulated skin conductance");
    } else {
      observations.push("Lower simulated skin conductance");
    }

    return {
      observations,
      interpretation:
        "These simulated signals cannot identify thoughts, emotions, or intentions."
    };
  }

  getHistory() {
    return [...this.history];
  }
}
