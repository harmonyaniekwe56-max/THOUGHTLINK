import { SessionEngine } from "./js/session-engine.js";
import { SignalEngine } from "./signal-engine.js";
import { PatternEngine } from "./pattern-engine.js";
import { IntelligenceCore } from "./intelligence-core.js";

export class ThoughtLink {
  constructor() {
    this.signals = new SignalEngine();
    this.patterns = new PatternEngine();
    this.intelligence = new IntelligenceCore();
  }

  runExperiment() {
    const sample = this.signals.generateSample();
    const pattern = this.patterns.addSample(sample);
    const analysis = this.intelligence.process(pattern);

    return {
      sample,
      pattern,
      analysis,
      report: this.getReport()
    };
  }

  getReport() {
    return {
      experiments: this.signals.getHistory(),
      calibration: this.patterns.getReport(),
      intelligence: this.intelligence.getReport()
    };
  }

  resetExperiment() {
    this.signals.history = [];
    this.patterns.reset();
    this.intelligence.reset();
  }
}

// ==========================================
// THOUGHTLINK SESSION INTEGRATION
// ==========================================

const sessionEngine = new SessionEngine();

function publishSessionUpdate(data) {
    window.dispatchEvent(
        new CustomEvent("thoughtlink:session-update", {
            detail: data
        })
    );
}

const ThoughtLinkSession = {

    start(participantName) {
        const result = sessionEngine.start(participantName);
        publishSessionUpdate(result);
        return result;
    },

    pause() {
        const result = sessionEngine.pause();
        publishSessionUpdate(result);
        return result;
    },

    resume() {
        const result = sessionEngine.resume();
        publishSessionUpdate(result);
        return result;
    },

    end() {
        const result = sessionEngine.end();
        publishSessionUpdate(result);
        return result;
    },

    status() {
        return sessionEngine.getStatus();
    },

    reset() {
        const result = sessionEngine.reset();
        publishSessionUpdate(result);
        return result;
    }
};

window.THOUGHTLINK_SESSION = ThoughtLinkSession;

console.log("THOUGHTLINK SESSION ENGINE CONNECTED");
