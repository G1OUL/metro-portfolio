const fs = require("fs"),
  sr = 44100,
  N = sr * 27,
  A = Buffer.alloc(4 * N);
const tau = Math.PI * 2,
  s = Math.sin,
  clamp = (x) => Math.max(0, Math.min(1, x)),
  ramp = (t, a, b) => clamp((t - a) / (b - a));
let seed = 288,
  low = 0,
  sub = 0,
  hiss = 0,
  drive = 0,
  motor = 0;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 1073741824 - 1;
}
const events = [
  [0.33, 523.25],
  [0.59, 659.25],
  [0.91, 784],
  [5, 784],
  [5.29, 523.25],
  [8.05, 880],
  [8.35, 880],
  [10.45, 523.25],
  [10.74, 659.25],
  [15.12, 587.33],
  [15.4, 739.98],
  [19.98, 659.25],
  [20.3, 830.61],
  [24.67, 659.25],
  [24.97, 784],
  [25.32, 1046.5],
];
for (let i = 0; i < N; i++) {
  let t = i / sr,
    noise = random();
  low += 0.05 * (noise - low);
  sub += 0.012 * (low - sub);
  hiss += 0.32 * (noise - hiss);
  const arrive = ramp(t, 0.2, 2.2) * (1 - ramp(t, 2.4, 5.4)),
    run = ramp(t, 9.5, 14),
    vel = arrive + run;
  const sweep = ramp(t, 2.8, 4.5) * (1 - ramp(t, 4.65, 5.31));
  const door =
    Math.max(0, s(((t - 5.4) / 0.93) * Math.PI)) * (t > 5.4 && t < 6.33) +
    Math.max(0, s(((t - 8.64) / 0.84) * Math.PI)) * (t > 8.64 && t < 9.48);
  drive += ((45 + vel * 33) * tau) / sr;
  motor += ((142 + vel * 111 + door * 224) * tau) / sr;
  let bed =
    sub * (0.39 + vel * 0.82) +
    low * (0.04 + 0.42 * vel + 0.37 * door) +
    hiss * (0.012 + 0.055 * vel + 0.057 * sweep + 0.047 * door);
  bed +=
    0.021 * s(tau * 50 * t) +
    0.047 * vel * s(drive) +
    (0.018 * vel + 0.024 * door) * s(motor) +
    sweep * 0.018 * s(1780 * tau * t + 29 * s(t * 5));
  let pulse = 1 - ((t * 3.33) % 1);
  bed += pulse ** 14 * run * (sub + low * 0.26 + 0.03 * s(1.74 * drive));
  for (let a of [6.29, 9.44]) {
    let u = t - a;
    if (u >= 0 && u < 0.36)
      bed += Math.exp(-30 * u) * (0.135 * s(440 * u) + 0.54 * low);
  }
  let melody = 0;
  for (let [a, f] of events) {
    const u = t - a;
    if (u < 0 || u > 2.4) continue;
    melody +=
      0.103 *
      (1 - Math.exp(-u * 90)) *
      Math.exp(-u * 2.65) *
      (s(tau * f * u) +
        0.31 * s(tau * 2.003 * f * u) +
        0.067 * s(tau * f * 3 * u));
  }
  const volume = ramp(t, 0, 0.15) * (1 - ramp(t, 26, 27));
  const pan = 0.2 * arrive * (2 * ramp(t, 1, 3) - 1);
  for (let c = 0; c < 2; c++)
    A.writeInt16LE(
      Math.round(
        32000 *
          Math.tanh((bed * (1 + (2 * c - 1) * pan) + melody) * 1.36 * volume),
      ),
      4 * i + 2 * c,
    );
}
fs.writeFileSync(__dirname + "/metro.pcm", A);
