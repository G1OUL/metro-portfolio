const copy = [
  [
    "Platform 01   •   Now arriving",
    "Hariom Upadhyay",
    "Computer Science student",
    "Board the metro",
  ],
  [
    "Stop 01   •   About",
    "Hello, I’m Hariom.",
    "BSc Computer Science  /  AI, data and web development",
    "About me",
  ],
  [
    "Stop 02   •   Skills",
    "My toolkit",
    "Python, SQL, R, JavaScript, Power BI and more",
    "Explore skills",
  ],
  [
    "Stop 03   •   Projects",
    "Selected projects",
    "Six builds, from loan comparison to machine learning.",
    "View projects",
  ],
  [
    "Stop 04   •   Contact",
    "Let’s connect.",
    "Have a project in mind?",
    "Get in touch",
  ],
];
const links = [
  "SmartLoan-AI-",
  "recommendation-engine-project",
  "Bhiv-masterdb",
  "data-classification-project",
  "week-1-r-data-cleaning-analysis",
  "rule-based-chatbot",
];
const times = [0, 11, 15.9, 20.7, 25.5];
let time = 0,
  playing = !matchMedia("(prefers-reduced-motion:reduce)").matches,
  auto = -1,
  active = -1,
  prev = 0,
  resume = false;
const dialog = $("dialog");
const audio = $("audio");
let sound = false;
function sync() {
  audio.currentTime = time;
  if (playing && sound) audio.play().catch(() => {});
  else audio.pause();
}
$("#sound").onclick = () => {
  sound = !sound;
  $("#wave").setAttribute(
    "d",
    sound ? "M16 9q3 3 0 6m3-9q6 6 0 12" : "M17 10l5 5m-5 0 5-5",
  );
  $("#sound").setAttribute(
    "aria-label",
    sound ? "Turn sound off" : "Turn sound on",
  );
  sync();
};
function play(b) {
  playing = b;
  sync();
  $("#play").textContent = b ? "Ⅱ" : "▶";
  $("#play").setAttribute("aria-label", b ? "Pause" : "Play");
}
function seek(t, b = true) {
  time = t;
  play(b);
  draw(t);
}
function mode(n) {
  auto = n;
  document.querySelectorAll("nav button").forEach((b, i) => {
    b.classList.toggle("on", i === n + 1);
    b.setAttribute("aria-pressed", i === n + 1);
  });
  draw(time);
}
document
  .querySelectorAll("nav button")
  .forEach((b, i) => (b.onclick = () => mode(i - 1)));
["Platform", ...stops].forEach((n, i) => {
  const b = document.createElement("button");
  b.textContent = n;
  b.onclick = () => seek(times[i], !i);
  $("#route").append(b);
});
$("#reset").onclick = () => seek(0);
$("#play").onclick = () => (time === 27 ? seek(0) : play(!playing));
$("#next").onclick = () => seek(times[(active + 1) % 5], false);
$("input").oninput = (e) => seek(Number(e.target.value), false);
function detail(n) {
  if (!n) {
    seek(6.15);
    return;
  }
  resume = playing;
  play(false);
  const contents = [
    "",
    "<p>I’m Hariom Upadhyay, a BSc Computer Science student. I work with data, machine learning and interactive websites. For SmartLoan AI, my capstone, I explored how processing fees and insurance change the cost of a loan.</p>",
    tech.map((t) => "<p>" + t + "</p>").join(""),
    work
      .map(
        (t, i) =>
          '<a target="_blank" rel="noreferrer" href="https://github.com/G1OUL/' +
          links[i] +
          '">' +
          t +
          "</a>",
      )
      .join(""),
    '<a href="mailto:cshariomupadhyay@gmail.com">cshariomupadhyay@gmail.com</a><a href="https://github.com/G1OUL">GitHub</a><a href="https://www.linkedin.com/in/Hariom-Upadhyay-b07848317">LinkedIn</a>',
  ];
  $("#detail").innerHTML =
    "<small>Stop 0" + n + "</small><h2>" + stops[n - 1] + "</h2>" + contents[n];
  dialog.showModal();
}
$("#open").onclick = () => detail(active);
$("dialog button").onclick = () => dialog.close();
dialog.onclose = () => play(resume);
const ray = new T.Raycaster();
R.domElement.onclick = (e) => {
  ray.setFromCamera(
    {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: 1 - (2 * e.clientY) / innerHeight,
    },
    C,
  );
  const hit = ray
    .intersectObjects(train.children, false)
    .find((x) => ads.includes(x.object.material));
  if (hit && time > 9) detail(1 + ads.indexOf(hit.object.material));
  else if (time < 6.15) seek(6.15);
};
const poses = [
  [0, 4.9, 1.53, 4.32, 1.13, 0, 66],
  [2.8, 3.87, 1.53, 4.14, 1.06, -0.035, 66],
  [5.45, 0.18, 1.45, 4.1, 0.05, -0.105, 68],
  [6.3, 0, 1.43, 3.87, 0, -0.09, 68],
  [8.55, 0, 1.45, 0.16, 0, -0.07, 74],
  [9.7, 0.23, 1.45, 0.03, -1.49, -0.075, 75],
  [10.9, 1.72, 1.4, 0.04, 0.23, -0.08, 73],
  [12.5, 1.94, 1.41, 0.04, 0.32, -0.085, 73],
  [13.7, 2.48, 1.46, 0.05, -1.49, -0.08, 74],
  [15.9, 5.16, 1.4, 0.06, 0.22, -0.06, 74],
  [17.55, 5.31, 1.41, 0.06, 0.29, -0.06, 74],
  [18.6, 5.87, 1.46, 0.04, -1.49, -0.08, 74],
  [20.7, 7.74, 1.4, 0.04, 0.25, -0.06, 74],
  [22.5, 7.98, 1.42, 0.03, 0.32, -0.06, 74],
  [23.7, 8.52, 1.47, 0.04, -1.52, -0.08, 74],
  [25.5, 11.15, 1.39, 0.04, 0.24, -0.08, 74],
  [27, 11.27, 1.39, 0.04, 0.3, -0.08, 74],
];
const warm = [0xf6faff, 0xffb475, 0x89b5ea].map((c) => new T.Color(c));
function draw(t) {
  const E = (a, b) => ease(t, a, b);
  const stage = t < 9.9 ? 0 : t < 13.8 ? 1 : t < 18.75 ? 2 : t < 23.8 ? 3 : 4;
  let u = auto < 0 ? E(10, 16) + E(17, 22) : auto;
  for (let i = 0; i < 2; i++) {
    horizons[i].phase.value = u;
    horizons[i].delta.value =
      Math.max(0, t - 10) ** 1.13 * (i ? 0.018 : 0.0035);
  }
  const low = Math.floor(Math.min(u, 1));
  sun.color.copy(warm[low]).lerp(warm[low + 1], u - low);
  sun.intensity = 2.1 - 1.0 * u;
  ambient.intensity = 1.55 - 0.43 * u;
  ambient.color.copy(sun.color).lerp(new T.Color(0xd8eaff), 0.43);
  fill.intensity = 0.75 - u * 0.27;
  cabin.intensity = 2 + u * 1.6;
  light.color.set(0xfff5dd).lerp(new T.Color(0xc1eaff), Math.max(0, u - 1));
  S.fog.color.copy(sun.color).multiplyScalar(0.54 - 0.24 * u);
  S.background = S.fog.color;
  train.position.x = -39 * Math.pow(1 - clamp((t - 0.4) / 4.9), 1.72);
  let distance = Math.max(0, t - 9.3) ** 1.65 * 2.25;
  station.position.x = -distance;
  station.visible = distance < 70;
  road.visible = t > 9.95;
  road.position.x = -distance % 9;
  doors.forEach(
    (g, i) =>
      (g.position.x = (i * 2 - 1) * 0.812 * (E(5.4, 6.3) - E(8.64, 9.48))),
  );
  const i = Math.max(
    1,
    poses.findIndex((p) => p[0] >= t),
  );
  let a = poses[i - 1],
    b = poses[i],
    s = E(a[0], b[0]),
    v = (j) => mix(a[j], b[j], s);
  let sway = E(9.5, 12) * Math.sin(t * 3.7);
  C.position.set(v(1), v(2) + sway * 0.009, v(3) + sway * 0.015);
  C.rotation.order = "YXZ";
  C.rotation.set(
    v(5),
    v(4) + (C.aspect < 0.8 ? 0.22 * (1 - E(2.5, 5)) : 0),
    sway * 0.003,
  );
  C.fov = v(6) + (C.aspect < 1 ? 17 : 0);
  C.updateProjectionMatrix();
  cabin.position.x = C.position.x + 0.6;
  if (stage !== active) {
    active = stage;
    $("h1").textContent = copy[stage][1];
    $("#line").textContent = copy[stage][2];
    $("#open").textContent = copy[stage][3] + "  →";
    Array.from($("#route").children).forEach((b, j) =>
      b.classList.toggle("on", j === stage),
    );
  }
  $("#status").textContent =
    t < 5.35
      ? copy[0][0]
      : t < 8.6
        ? "Platform 01   •   Boarding"
        : t < 9.9
          ? "Doors closing   •   Next stop: About"
          : copy[stage][0];
  $("#open").hidden = t >= 6.15 && t < 9.9;
  $("input").value = t;
  R.render(S, C);
}
function resize() {
  C.aspect = innerWidth / innerHeight;
  R.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  R.setSize(innerWidth, innerHeight, false);
  draw(time);
}
onresize = resize;
function tick(now) {
  if (playing && prev) {
    time = Math.min(
      27,
      sound && !audio.paused
        ? audio.currentTime
        : time + Math.min(0.1, (now - prev) / 1000),
    );
    draw(time);
    if (time === 27) play(false);
  }
  prev = now;
  requestAnimationFrame(tick);
}
onkeydown = (e) => {
  if (dialog.open || e.target.matches("button,input,a")) return;
  if (e.key === " ") {
    e.preventDefault();
    $("#play").click();
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft")
    seek(
      Math.min(27, Math.max(0, time + (e.key === "ArrowLeft" ? -1 : 1))),
      false,
    );
};
mode(-1);
resize();
play(playing);
requestAnimationFrame(tick);
