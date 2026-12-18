import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const $ = (s) => document.querySelector(s);
const R = new T.WebGLRenderer({
  canvas: $("canvas"),
  antialias: true,
  preserveDrawingBuffer: true,
});
const S = new T.Scene(),
  C = new T.PerspectiveCamera(66, 1, 0.035, 150);
S.fog = new T.FogExp2(0x98b5c8, 0.017);
const pi = Math.PI,
  half = pi / 2,
  clamp = (t) => Math.min(1, Math.max(0, t)),
  mix = (a, b, k) => a + (b - a) * k;
const ease = (t, a, b) => {
  let k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
};
let seed = 313;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function paint(w, h, fn) {
  let canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  let g = canvas.getContext("2d");
  g.paintRect = (c, x = 0, y = 0, a = w, b = h) => {
    g.fillStyle = c;
    g.fillRect(x, y, a, b);
  };
  g.label = (str, x, y, size, col = "#fff", font = "Arial", align = "left") => {
    g.font = "bold " + size + "px " + font;
    g.textAlign = align;
    g.fillStyle = col;
    g.fillText(str, x, y);
  };
  fn(g, w, h);
  let m = new T.CanvasTexture(canvas);
  m.colorSpace = T.SRGBColorSpace;
  m.anisotropy = 4;
  return m;
}
function group(parent = S) {
  const g = new T.Group();
  parent.add(g);
  return g;
}
const train = group(),
  station = group(),
  doors = [group(train), group(train)],
  city = group();
const mats = new Map();
function mat(c) {
  if (typeof c === "object") return c;
  if (!mats.has(c))
    mats.set(
      c,
      new T.MeshPhongMaterial({ color: c, specular: 0x262526, shininess: 26 }),
    );
  return mats.get(c);
}
const lit = (c) => new T.MeshBasicMaterial({ color: c });
const tex = (t) => new T.MeshBasicMaterial({ map: t });
const metal = new T.MeshPhongMaterial({
  color: 0x929aa1,
  specular: 0xf4f7ff,
  shininess: 35,
});
const steel = new T.MeshPhongMaterial({
  color: 0x68747c,
  specular: 0xffffff,
  shininess: 18,
});
const ink = 0x15222a,
  yellow = 0xf3ad18,
  blue = 0x046eae,
  white = 0xe7e2d4,
  light = lit(0xfff3d9),
  cyan = lit(0xa9efff),
  orange = lit(0xffae24);
const geom = new Map();
function piece(p, m, x, y, z, geo) {
  const obj = new T.Mesh(geo, mat(m));
  obj.position.set(x, y, z);
  p.add(obj);
  return obj;
}
function box(p, m, x, y, z, w, h, d, r = 0) {
  const k = [w, h, d, r].join();
  if (!geom.has(k))
    geom.set(
      k,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    );
  return piece(p, m, x, y, z, geom.get(k));
}
function post(p, x, y, z, l, r = 0.023, axis = "y", m = steel) {
  const ob = piece(p, m, x, y, z, new T.CylinderGeometry(r, r, l, 12));
  if (axis === "x") ob.rotation.z = half;
  if (axis === "z") ob.rotation.x = half;
  return ob;
}
function panel(p, m, x, y, z, w, h, ry = 0) {
  let ob = piece(p, m, x, y, z, new T.PlaneGeometry(w, h));
  ob.rotation.y = ry;
  return ob;
}
function batch(p) {
  const sets = new Map();
  for (const obj of [...p.children]) {
    if (!obj.isMesh || obj.userData.dynamic) continue;
    const a = obj.geometry.index
      ? obj.geometry.toNonIndexed()
      : obj.geometry.clone();
    obj.updateMatrix();
    a.applyMatrix4(obj.matrix);
    if (!sets.has(obj.material)) sets.set(obj.material, []);
    sets.get(obj.material).push(a);
    p.remove(obj);
  }
  for (const [m, list] of sets) p.add(new T.Mesh(mergeGeometries(list), m));
}
const ambient = new T.HemisphereLight(0xe5f1ff, 0x9e8f7d, 1.5),
  sun = new T.DirectionalLight(0xffedcb, 2.3);
sun.position.set(5, 7, 4);
S.add(ambient, sun);
const cabin = new T.PointLight(0xffdfac, 4, 6, 1.4);
cabin.position.set(1, 2, 0);
S.add(cabin);
const fill = new T.DirectionalLight(0xadc7ed, 0.75);
fill.position.set(-2, 3, -6);
S.add(fill);
// City and elevated viaduct, with near and distant scenery moving at different speeds.
const skyColors = [
  ["#558bbd", "#f8edcf", "#7fa4b9"],
  ["#946293", "#ffb377", "#f87636"],
  ["#07132f", "#454562", "#203948"],
];
function horizon(layer, mode) {
  seed = 88 + layer * 923;
  return paint(3072, 768, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, 490);
    skyColors[mode].forEach((c, i) => grad.addColorStop(i / 2, c));
    if (!layer) {
      g.paintRect(grad);
      g.fillStyle = ["#fff4c1", "#ffe68d", "#ffffe6"][mode];
      g.beginPath();
      g.arc(1640, mode === 1 ? 339 : 229, 27, 0, pi * 2);
      g.fill();
    }
    for (let row = 0; row < 2; row++) {
      for (let x = 0; x < w; ) {
        let width = Math.floor(32 + rand() * 83),
          y = Math.floor(
            455 +
              layer * 55 -
              rand() * (155 - row * 22) -
              Math.pow(rand(), 6) * 89,
          );
        const lum =
          (mode === 2 ? 13 : mode === 1 ? 31 : 55) +
          rand() * 12 -
          row * 11 -
          layer * 13;
        g.paintRect(
          "hsl(" + (mode === 1 ? 264 : 210) + ",21%," + lum + "%)",
          x,
          y,
          width,
          h - y,
        );
        g.paintRect("#13173745", x, y, width * 0.3, h - y);
        g.paintRect("#263545", x + width * 0.25, y - 9, width * 0.35, 9);
        for (let a = x + 5; a < x + width - 8; a += 12)
          for (let b = y + 9; b < 560; b += 14) {
            const k = rand();
            g.paintRect(
              k < [0.02, 0.27, 0.62][mode]
                ? k < 0.19
                  ? "#ffe7a4"
                  : "#ffb45d"
                : "#0b152d66",
              a,
              b,
              7,
              7,
            );
          }
        x += width + Math.floor(rand() * 14);
      }
    }
    if (layer) {
      for (let i = 0; i < 380; i++) {
        g.fillStyle = ["#385c43", "#463c39", "#0a1822"][mode];
        g.beginPath();
        g.arc(rand() * w, 485 + rand() * 68, rand() * 39 + 18, 0, pi * 2);
        g.fill();
      }
    }
  });
}
const horizons = [];
for (let layer = 0; layer < 2; layer++) {
  const textures = [0, 1, 2].map((i) => horizon(layer, i));
  for (const m of textures) m.wrapS = T.RepeatWrapping;
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: {
      day: { value: textures[0] },
      eve: { value: textures[1] },
      night: { value: textures[2] },
      phase: { value: 0 },
      delta: { value: 0 },
    },
    vertexShader:
      "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform sampler2D day,eve,night; uniform float phase,delta; varying vec2 v;
 void main(){vec2 u=vec2(v.x*2.+delta,v.y);gl_FragColor=mix(mix(texture2D(day,u),texture2D(eve,u),min(phase,1.)),texture2D(night,u),max(phase-1.,0.));
 #include <colorspace_fragment>
 }`,
  });
  horizons.push(material.uniforms);
  for (let s of [-1, 1]) {
    const h = layer ? 18 : 39;
    let o = panel(city, material, 0, 1, s * (layer ? 9 : 24), 8 * h, h);
    o.renderOrder = -3 + layer;
  }
}
const road = group();
for (let s of [-1, 1]) {
  box(road, 0x6f7880, 0, -0.57, 3 * s, 150, 1, 1);
  for (let i = -8; i <= 8; i++) {
    box(road, 0x333b49, i * 9, 2.8, 4 * s, 0.12, 7, 0.14);
    box(road, 0x848787, i * 9, 0.27, 3 * s, 8.98, 0.12, 0.16);
  }
}
const tiles = paint(512, 512, (g) => {
  g.paintRect("#838e93");
  for (let i = 0; i < 15000; i++)
    g.paintRect(
      rand() > 0.5 ? "#ffffff21" : "#10182228",
      rand() * 512,
      rand() * 512,
      2,
      2,
    );
  g.paintRect("#364652", 0, 0, 2, 512);
  g.paintRect("#364652", 0, 0, 512, 2);
});
tiles.wrapS = tiles.wrapT = T.RepeatWrapping;
tiles.repeat.set(104, 9);
const tileMat = new T.MeshPhongMaterial({
  map: tiles,
  specular: 0x777875,
  shininess: 12,
});
const floor = panel(station, tileMat, 0, -0.01, 5.15, 80, 7);
floor.rotation.x = -half;
box(station, 0x32373a, 0, -0.47, 5.15, 80, 0.9, 7);
box(station, yellow, 0, 0.002, 2.03, 80, 0.014, 0.26);
for (let i = 0; i < 5; i++)
  box(station, 0xffcb4a, 0, 0.012, 1.93 + i * 0.05, 80, 0.01, 0.018);
box(station, 0x111c24, 0, 0.001, 4.34, 80, 0.012, 0.4);
box(station, 0x222d33, 0, 4.91, 3.15, 80, 0.14, 12);
for (let i = 0; i < 57; i++)
  box(station, 0x3b454c, 0, 4.79, -2 + i * 0.19, 80, 0.15, 0.05);
for (let z of [1.45, 3.5, 6.6]) {
  box(station, 0x586061, 0, 4.56, z, 80, 0.21, 0.32);
  box(station, z === 1.45 ? cyan : light, 0, 4.44, z, 80, 0.04, 0.14);
}
const stationName = tex(
  paint(1320, 240, (g) => {
    g.paintRect("#0b2339");
    g.paintRect("#ffc343", 0, 0, 210, 240);
    g.label("01", 35, 164, 123, "#0b2339");
    g.label("Portfolio Express", 254, 117, 95);
    g.label(
      "HARIOM UPADHYAY    /    COMPUTER SCIENCE",
      260,
      188,
      40,
      "#a9e7ff",
    );
    g.label("→", 1135, 167, 155, "#ffc343");
  }),
);
const marker = tex(
  paint(288, 384, (g) => {
    g.paintRect("#042234");
    g.label("01", 40, 196, 166, "#ffca57");
    g.label("PLATFORM", 34, 285, 42);
  }),
);
for (let i = -6; i <= 6; i++) {
  let x = i * 6 - 2;
  box(station, 0x918c84, x, 2.34, 5.9, 0.84, 4.68, 0.85);
  box(station, ink, x, 0.2, 5.9, 0.92, 0.4, 0.91);
  box(station, 0x66757e, x, 4.14, 3, 0.36, 0.46, 11);
  panel(station, marker, x, 1.9, 5.46, 0.71, 1.05, pi);
  box(station, 0x424f56, x, 2, -2.8, 0.22, 5, 0.22);
  for (let s of [-1, 1]) {
    const ar = box(
      station,
      yellow,
      x + 2 + s * 0.09,
      0.009,
      2.61,
      0.077,
      0.01,
      0.28,
    );
    ar.rotation.y = -s * 0.74;
  }
  box(station, yellow, x + 2, 0.01, 2.83, 0.079, 0.01, 0.44);
  if (i % 2 === 0) {
    let z = 3.21;
    box(station, ink, x, 3.28, z, 0.13, 0.72, 3.85);
    panel(station, stationName, x + 0.068, 3.28, z, 3.82, 0.69, half);
    for (let a of [-1, 1]) post(station, x, 3.87, z + a * 1.5, 0.54);
  }
}
for (const s of [-1, 1]) box(station, steel, 0, -0.62, s * 0.72, 90, 0.2, 0.12);
const wash = new T.PointLight(0x9ddcff, 12, 8, 1.7);
wash.position.set(-1.6, 3.4, 3.24);
station.add(wash);
const pool = new T.PointLight(0xffdb9c, 10, 8, 1.7);
pool.position.set(-7, 3.25, 3.24);
station.add(pool);
for (let i = -6; i <= 6; i++) {
  const x = 6 * i - 2;
  box(station, 0x252d30, x, 0.03, 5.9, 1.15, 0.06, 1.15);
  for (let z of [2.31, 4.57])
    box(station, lit(0xc4eaff), x, 0.011, z, 1.2, 0.005, 0.026);
}
batch(station);
batch(road);
