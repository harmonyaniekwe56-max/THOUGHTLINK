
/*
  THOUGHTLINK — VYRA TECHNOLOGIES
  PHASE 8: SIMULATED SIGNAL ENGINE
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

    return sample;
  }

  getHistory() {
    return [...this.history];
  }

  reset() {
    this.history = [];
  }
}
