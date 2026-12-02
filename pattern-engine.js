
/*
  THOUGHTLINK — VYRA TECHNOLOGIES
  PHASE 8: PERSONAL CALIBRATION
  SIMULATED DATA ONLY
*/

export class PatternEngine {
  constructor() {
    this.samples = [];
    this.baseline = null;
    this.calibrationSamples = 5;
  }

  addSample(sample) {
    this.samples.push(sample);

    if (!this.baseline && this.samples.length >= this.calibrationSamples) {
      this.establishBaseline();
    }

    return this.analyse();
  }

  average(data, key) {
    return data.reduce((sum, item) => sum + item[key], 0) / data.length;
  }

  establishBaseline() {
    const data = this.samples.slice(0, this.calibrationSamples);

    this.baseline = {
      eda: this.average(data, "eda"),
      pulse: this.average(data, "pulse"),
      temperature: this.average(data, "temperature")
    };
  }

  analyse() {
    const count = this.samples.length;

    if (!this.baseline) {
      return {
        status: "LEARNING",
        message: `Collecting baseline samples: ${count}/${this.calibrationSamples}.`,
        sampleCount: count,
        requiredSamples: this.calibrationSamples,
        confidence: 0,
        unusual: [],
        changes: null,
        baseline: null
      };
    }

    const latest = this.samples[count - 1];

    const changes = {
      eda: Number((latest.eda - this.baseline.eda).toFixed(2)),
      pulse: Number((latest.pulse - this.baseline.pulse).toFixed(2)),
      temperature: Number(
        (latest.temperature - this.baseline.temperature).toFixed(2)
      )
    };

    const unusual = [];

    if (Math.abs(changes.eda) > 1.5)
      unusual.push("EDA differs from baseline");

    if (Math.abs(changes.pulse) > 12)
      unusual.push("Pulse differs from baseline");

    if (Math.abs(changes.temperature) > 1)
      unusual.push("Temperature differs from baseline");

    return {
      status: unusual.length ? "PATTERN CHANGE" : "STABLE PATTERN",
      message: unusual.length
        ? "Differences from the simulated baseline were detected."
        : "Readings are relatively similar to the simulated baseline.",
      sampleCount: count,
      requiredSamples: this.calibrationSamples,
      confidence: 100,
      changes,
      unusual,
      baseline: { ...this.baseline }
    };
  }

  getReport() {
    return {
      totalSamples: this.samples.length,
      calibrated: Boolean(this.baseline),
      baseline: this.baseline
    };
  }

  reset() {
    this.samples = [];
    this.baseline = null;
  }
}
