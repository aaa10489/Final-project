/* =========================================================
   sounds.js · every sound on the site
   All sounds are made live with Tone.js synths (Week 8b),
   so there are no audio files to download or credit.
   ========================================================= */

let soundOn = true;
let sfx = null;   // the synths are built after the first click

function setUpSounds() {
  if (sfx || typeof Tone === "undefined") return;   // already built, or Tone.js didn't load
  Tone.start();

  const vibrato = new Tone.Vibrato(18, 0.25).toDestination();
  const crowdFilter = new Tone.Filter(1100, "bandpass").toDestination();

  sfx = {
    whistle: new Tone.Synth({ oscillator: { type: "sine" }, volume: -14 }).connect(vibrato),
    kick: new Tone.MembraneSynth({ volume: -4 }).toDestination(),
    tick: new Tone.Synth({ oscillator: { type: "triangle" }, volume: -20 }).toDestination(),
    crowd: new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.25, decay: 0.4, sustain: 0.6, release: 1.4 },
      volume: -14
    }).connect(crowdFilter),
    net: new Tone.NoiseSynth({
      noise: { type: "white" },
      envelope: { attack: 0.005, decay: 0.12, sustain: 0 },
      volume: -18
    }).toDestination(),
    tune: new Tone.PolySynth(Tone.Synth, { volume: -14 }).toDestination(),
    groan: new Tone.Synth({ oscillator: { type: "sawtooth" }, volume: -24 }).toDestination()
  };
}

// play a named sound (does nothing when sound is off)
function play(name) {
  if (!soundOn || !sfx) return;
  const now = Tone.now();

  switch (name) {
    case "whistle":   // referee: two short blasts
      sfx.whistle.triggerAttackRelease(2900, 0.12, now);
      sfx.whistle.triggerAttackRelease(2900, 0.35, now + 0.22);
      break;
    case "fulltime":  // three blasts, the last one long
      [0, 0.3, 0.6].forEach((t, i) => sfx.whistle.triggerAttackRelease(2900, i === 2 ? 0.8 : 0.18, now + t));
      break;
    case "kick":
      sfx.kick.triggerAttackRelease("C2", "16n", now);
      break;
    case "tick":
      sfx.tick.triggerAttackRelease("C6", "64n", now);
      break;
    case "close":
      sfx.tick.triggerAttackRelease("G4", "32n", now);
      break;
    case "net":
      sfx.net.triggerAttackRelease(0.15, now);
      break;
    case "goal":      // crowd roar + a little victory tune
      sfx.crowd.triggerAttackRelease(1.8, now);
      ["C5", "E5", "G5", "C6"].forEach((n, i) => sfx.tune.triggerAttackRelease(n, "16n", now + 0.1 + i * 0.12));
      break;
    case "roar":      // the big one, for the intro goal
      sfx.crowd.triggerAttackRelease(3, now);
      ["C5", "E5", "G5", "C6", "G5", "C6"].forEach((n, i) => sfx.tune.triggerAttackRelease(n, "16n", now + 0.2 + i * 0.13));
      break;
    case "save":      // the crowd goes "ohhh"
      sfx.groan.triggerAttackRelease("A3", 0.15, now);
      sfx.groan.triggerAttackRelease("F3", 0.5, now + 0.15);
      break;
  }
}
