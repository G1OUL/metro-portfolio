const stops = ["About", "Skills", "Projects", "Contact"];
const routeMap = tex(
  paint(1200, 160, (g) => {
    g.paintRect("#f7f1df");
    g.paintRect("#027493", 30, 76, 1140, 9);
    stops.forEach((n, i) => {
      const x = 135 + i * 305;
      g.fillStyle = "#113441";
      g.beginPath();
      g.arc(x, 80, 15, 0, 2 * pi);
      g.fill();
      g.label(n, x, 54, 38, "#0a2637", "Arial", "center");
      g.label("0" + (i + 1), x, 136, 27, "#136881", "Consolas", "center");
    });
  }),
);
const tech = [
  "Python  /  SQL  /  R",
  "Excel  /  Power BI  /  ggplot2",
  "JavaScript  /  HTML  /  CSS",
  "Three.js  /  WebGL",
];
const work = [
  "SmartLoan AI",
  "Recommendation engine",
  "MASTERDB",
  "Iris classification",
  "Census income analysis",
  "Rule-based chatbot",
];
function advert(k) {
  const title = [
    "Hariom Upadhyay",
    "My toolkit",
    "Selected projects",
    "Get in touch",
  ][k];
  const rows = [
    [
      "BSc Computer Science",
      "Machine learning",
      "Data science",
      "Web development",
    ],
    tech,
    work,
    [
      "github.com/G1OUL",
      "LinkedIn  /  Hariom Upadhyay",
      "cshariomupadhyay@gmail.com",
    ],
  ][k];
  return tex(
    paint(720, 980, (g) => {
      g.paintRect(["#052a3c", "#094844", "#172f57", "#52273a"][k]);
      g.label(
        "HU    /    PORTFOLIO EXPRESS",
        48,
        76,
        31,
        "#ffdc80",
        "Consolas",
      );
      g.paintRect("#ffffff33", 48, 110, 624, 3);
      g.label("0" + (k + 1), 40, 317, 202, "#ffc74f");
      g.label(title, 44, 422, 68);
      rows.forEach((row, i) => {
        g.paintRect("#ffffff40", 48, 459 + i * 76, 624, 2);
        g.label(row, 48, 513 + i * 76, 39);
      });
      g.paintRect("#ffc74f", 0, 948, 720, 32);
    }),
  );
}
const ads = stops.map((_, i) => advert(i));
const display = tex(
  paint(1080, 120, (g) => {
    g.paintRect("#0a1519");
    g.label("01    PORTFOLIO EXPRESS    →", 62, 85, 64, "#ffb62e", "Consolas");
  }),
);
const vinyl = paint(256, 256, (g) => {
  g.paintRect("#54636b");
  for (let i = 0; i < 4900; i++)
    g.paintRect(
      rand() < 0.5 ? "#869594" : "#46555a",
      rand() * 256,
      rand() * 256,
      1,
      1,
    );
});
vinyl.wrapS = vinyl.wrapT = T.RepeatWrapping;
vinyl.repeat.set(14, 2);
box(train, 0x434e57, 0, -0.23, 0, 42, 0.42, 3.12, 0.07);
box(
  train,
  new T.MeshPhongMaterial({ map: vinyl, specular: 0x333333 }),
  0,
  -0.012,
  0,
  42,
  0.024,
  3.05,
);
box(train, metal, 0, 2.56, 0, 42, 0.33, 3.13, 0.135);
box(train, white, 0, 2.39, 0, 41.95, 0.1, 2.98);
for (let s of [-1, 1]) {
  const z = 1.5 * s;
  box(train, white, 0, 2.245, z, 42, 0.39, 0.13);
  box(train, metal, 0, 2.285, z + s * 0.069, 42, 0.28, 0.028);
  box(train, ink, 0, 2.09, z + s * 0.067, 42, 0.04, 0.027);
  box(train, light, 0, 2.318, s * 0.83, 42, 0.04, 0.18);
  for (let l of [-1, 1])
    box(train, steel, 0, 2.316, s * 0.83 + l * 0.105, 42, 0.044, 0.018);
  post(train, 0, 2.09, s * 0.61, 41, 0.023, "x");
  for (let i = -47; i <= 47; i++) {
    let x = i * 0.43;
    box(train, ink, x, 1.984, s * 0.61, 0.032, 0.22, 0.02);
    for (let d of [-1, 1])
      box(
        train,
        ink,
        x + d * 0.05,
        1.81,
        s * 0.61,
        0.022,
        0.178,
        0.024,
      ).rotation.z = d * 0.52;
    post(train, x, 1.737, s * 0.61, 0.203, 0.017, "x", ink);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 6;
    panel(train, routeMap, x, 2.19, z - s * 0.07, 2.05, 0.26, s < 0 ? 0 : pi);
    panel(train, display, x, 2.28, z + s * 0.09, 2.05, 0.225, s > 0 ? 0 : pi);
    for (let d of [-1, 1]) {
      let a = x + d * 1.23;
      box(train, white, a, 1.03, z, 0.86, 2.06, 0.133);
      box(train, metal, a, 1.03, z + s * 0.065, 0.86, 2.06, 0.028);
      box(train, blue, a, 0.7, z + s * 0.082, 0.86, 0.23, 0.012);
      post(train, x + d * 0.92, 1.19, z - s * 0.15, 0.91);
      for (let y of [0.74, 1.65])
        post(train, x + d * 0.92, y, z - s * 0.11, 0.12, 0.022, "z");
      box(train, ink, x + d * 0.825, 1.03, z, 0.055, 2.06, 0.17);
      post(train, x + d * 1.69, 1.17, s * 0.85, 2.34);
      const door = i === 0 && s === 1 ? doors[(d + 1) / 2] : train;
      let dx = x + d * 0.405,
        dz = z + s * 0.133;
      for (let v of [-1, 1])
        box(door, metal, dx + v * 0.34, 1.025, dz, 0.132, 2.05, 0.064);
      box(door, metal, dx, 0.427, dz, 0.552, 0.854, 0.064);
      box(door, metal, dx, 1.962, dz, 0.552, 0.185, 0.064);
      box(door, blue, dx, 0.7, dz + s * 0.034, 0.807, 0.23, 0.012);
      box(door, ink, x + d * 0.016, 1.024, dz, 0.035, 2.048, 0.08);
      for (let v of [-1, 1]) {
        box(door, ink, dx + v * 0.274, 1.366, dz, 0.05, 1.065, 0.076);
        box(door, ink, dx, 1.366 + v * 0.515, dz, 0.56, 0.052, 0.076);
      }
      box(door, orange, dx, 1.036, dz + s * 0.041, 0.47, 0.016, 0.012);
      box(train, steel, x + d * 0.414, 0.003, z, 0.8, 0.012, 0.21);
    }
    if (i === 3) continue;
    const a = x + 3;
    box(train, white, a, 0.436, z, 2.68, 0.872, 0.14);
    box(train, metal, a, 0.436, z + s * 0.073, 2.68, 0.872, 0.018);
    box(train, blue, a, 0.7, z + s * 0.09, 2.68, 0.23, 0.01);
    box(train, white, a, 1.958, z, 2.68, 0.22, 0.14);
    for (let d of [-1, 1]) {
      box(train, ink, a, 1.36 + d * 0.49, z, 2.72, 0.055, 0.156);
      box(train, ink, a + d * 1.32, 1.36, z, 0.065, 1, 0.156);
    }
    box(train, ink, a, 0.2, s * 1.22, 2.59, 0.39, 0.42, 0.035);
    box(train, 0x46525e, a, 0.19, s * 0.997, 2.47, 0.22, 0.012);
    for (let v = 0; v < 4; v++) {
      box(
        train,
        steel,
        a + (v - 1.5) * 0.632,
        0.45,
        s * 1.17,
        0.628,
        0.116,
        0.542,
        0.055,
      );
      box(
        train,
        metal,
        a + (v - 1.5) * 0.632,
        0.684,
        s * 1.361,
        0.63,
        0.47,
        0.104,
        0.05,
      ).rotation.x = s * 0.13;
    }
    panel(train, routeMap, a, 2.14, z - s * 0.074, 2.36, 0.304, s < 0 ? 0 : pi);
  }
}
for (let i = 0; i < 4; i++) {
  const x = 1.285 + Math.floor(i / 2) * 6 + (i % 2) * 3.43;
  box(train, ink, x, 1.402, -1.411, 0.792, 1.063, 0.058, 0.024);
  panel(train, ads[i], x, 1.402, -1.378, 0.736, 1.003);
}
for (let i = -3; i <= 3; i++) {
  let x = i * 6;
  box(train, 0x9daeb2, x, 2.305, 0, 1.55, 0.07, 0.63);
  for (let j = 0; j < 10; j++)
    box(train, 0x34404a, x - 0.65 + j * 0.14, 2.265, 0, 0.041, 0.011, 0.56);
  for (let s of [-1, 1]) post(train, x + 0.98, 2.22, s * 0.61, 0.26);
}
// Front cab and LED destination sign
for (let s of [-1, 1]) {
  let x = 21 * s;
  box(train, metal, x, 1.17, 0, 0.56, 2.91, 3.12, 0.24);
  box(train, 0x0a1e2a, x + s * 0.245, 1.55, 0, 0.16, 1.86, 2.85, 0.08);
  box(train, 0x1b3341, x + s * 0.333, 1.61, 0, 0.04, 1.29, 2.52);
  box(train, blue, x + s * 0.28, 0.5, 0, 0.07, 0.2, 2.82);
  panel(train, display, x + s * 0.37, 2.29, 0, 2.1, 0.235, s * half);
  for (let v of [-1, 1]) {
    box(train, ink, x + s * 0.32, 0.31, v * 1.07, 0.09, 0.31, 0.66, 0.04);
    for (let b of [-1, 1])
      post(
        train,
        x + s * 0.378,
        0.31,
        v * 1.07 + b * 0.149,
        0.09,
        0.093,
        "x",
        light,
      );
  }
}
const filmGlass = new T.MeshBasicMaterial({
  color: 0x6097b1,
  transparent: true,
  opacity: 0.105,
  side: T.DoubleSide,
  depthWrite: false,
});
for (let s of [-1, 1])
  for (let j = -3; j <= 3; j++) {
    const x = j * 6;
    if (j < 3) panel(train, filmGlass, x + 3, 1.35, s * 1.5, 2.62, 0.96);
    for (let d of [-1, 1])
      panel(
        j === 0 && s === 1 ? doors[(d + 1) / 2] : train,
        filmGlass,
        x + d * 0.405,
        1.365,
        s * 1.63,
        0.54,
        1.03,
      );
  }
batch(train);
doors.forEach(batch);
