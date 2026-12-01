
/*
  THOUGHTLINK — VYRA TECHNOLOGIES
  PHASE 5: PATTERN LEARNING

  All input data is simulated.
*/

export class PatternEngine {

  constructor() {
    this.samples = [];
    this.baseline = null;
  }

  addSample(sample) {
    this.samples.push(sample);

    if (this.samples.length > 50) {
      this.samples.shift();
    }

    if (this.samples.length >= 5 && !this.baseline) {
      this.establishBaseline();
    }

    return this.analyse();
  }

  establishBaseline() {
    const data = this.samples.slice(0, 5);

    this.baseline = {
      eda: this.average(data, "eda"),
      pulse: this.average(data, "pulse"),
      temperature: this.average(data, "temperature")
    };
  }

  average(data, key) {
    return data.reduce(
      (sum, item) => sum + item[key], 0
    ) / data.length;
  }

  analyse() {
    if (!this.baseline) {
      return {
        status: "LEARNING",
        message: "Collecting baseline samples.",
        confidence: 0
      };
    }

    const latest = this.samples[
      this.samples.length - 1
    ];

    const changes = {
      eda: latest.eda - this.baseline.eda,
      pulse: latest.pulse - this.baseline.pulse,
      temperature:
        latest.temperature - this.baseline.temperature
    };

    const unusual = [];

    if (Math.abs(changes.eda) > 1.5) {
      unusual.push("EDA pattern changed");
    }

    if (Math.abs(changes.pulse) > 12) {
      unusual.push("Pulse pattern changed");
    }

    if (Math.abs(changes.temperature) > 1) {
      unusual.push("Temperature pattern changed");
    }

    return {
      status: unusual.length
        ? "PATTERN CHANGE"
        : "STABLE PATTERN",

      changes,

      unusual,

      message: unusual.length
        ? "A difference from the simulated baseline was detected."
        : "No major difference from the simulated baseline was detected.",

      confidence: Math.min(
        95,
        this.samples.length * 2
      )
    };
  }

  reset() {
    this.samples = [];
    this.baseline = null;
  }
}
