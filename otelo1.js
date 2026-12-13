/* =========================================================
   OTELO 1 – interactive page
   ---------------------------------------------------------
   - 3D model (Three.js, /vendor) driven by the modified DH model
     of the report (otelo1-kin.js): every frame of the robot is the
     matrix wT_j computed from q, so what you see is the real kinematics.
   - Live tables: DH table, wT6, inverse-model round trip, Jacobian.
   - Charts drawn on <canvas>: det J (q4), wrist rates, dexterity, delay.
   Units: the robot is modelled in mm, the scene is in units of 100 mm.
   ========================================================= */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import * as K from './otelo1-kin.js';

const D = Math.PI / 180;
const lang = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');
const tr = o => o[lang()];
const $ = s => document.querySelector(s);
const fmt = (v, n = 2) => {
    const s = (Math.abs(v) < 0.5 * 10 ** -n ? 0 : v).toFixed(n);
    return lang() === 'fr' ? s.replace('.', ',') : s;
};
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = name => getComputedStyle(document.body).getPropertyValue(name).trim();

const TXT = {
    joints: [
        { en: 'P1 · slide x', fr: 'P1 · glissière x' },
        { en: 'P2 · slide y', fr: 'P2 · glissière y' },
        { en: 'R1 · lean direction', fr: 'R1 · direction' },
        { en: 'R2 · tilt', fr: 'R2 · inclinaison' },
        { en: 'R3 · spin', fr: 'R3 · rotation propre' },
        { en: 'P3 · push', fr: 'P3 · appui' }
    ],
    tips: [
        { en: 'P1: horizontal slide along x (5 cm), stepper motor. Chooses the contact point.', fr: 'P1 : glissière horizontale selon x (5 cm), moteur pas à pas. Choisit le point de contact.' },
        { en: 'P2: horizontal slide along y (5 cm), perpendicular to P1.', fr: 'P2 : glissière horizontale selon y (5 cm), perpendiculaire à P1.' },
        { en: 'R1: rotation about the vertical. Sets the direction in which the probe leans.', fr: 'R1 : rotation autour de la verticale. Fixe la direction dans laquelle la sonde penche.' },
        { en: 'R2: its axis is at α from R1 and R3. Sets the probe tilt.', fr: 'R2 : son axe est à α de R1 et R3. Fixe l’inclinaison de la sonde.' },
        { en: 'R3: rotation about the probe axis. Turns the ultrasound image plane.', fr: 'R3 : rotation autour de l’axe de la sonde. Tourne le plan de coupe.' },
        { en: 'P3: translation along the probe axis (3 cm) to adjust the contact force.', fr: 'P3 : translation le long de l’axe de la sonde (3 cm) pour régler l’effort de contact.' }
    ],
    housing: { en: 'Housing with the P1/P2 positioning module, held by legs on a ring placed on the patient.', fr: 'Boîtier avec le module de positionnement P1/P2, tenu par des pieds sur un anneau posé sur le patient.' },
    rcm: { en: 'RCM: remote centre of motion. The three wrist axes cross here, on the skin.', fr: 'RCM : centre de rotation déporté. Les trois axes du poignet s’y croisent, sur la peau.' },
    central: { en: 'Central singularity: probe ⟂ skin, R1 and R3 aligned, one rotation is lost', fr: 'Singularité centrale : sonde ⟂ peau, R1 et R3 alignés, une rotation est perdue' },
    nearCentral: { en: 'Close to the central singularity: small gestures → fast wrist motions', fr: 'Proche de la singularité centrale : petits gestes → mouvements rapides du poignet' },
    peripheral: { en: 'Peripheral singularity: maximum tilt 2α, edge of the workspace', fr: 'Singularité périphérique : inclinaison max 2α, bord de l’espace de travail' },
    overSpeed: { en: 'Wrist motors at {v} rad/s: the same calm gesture now needs a dangerous speed', fr: 'Moteurs du poignet à {v} rad/s : le même geste calme exige une vitesse dangereuse' },
    lifted: { en: 'Probe lifted off the skin (q₆ < 0)', fr: 'Sonde décollée de la peau (q₆ < 0)' },
    crossing: { en: 'The expert tilts the probe calmly through the vertical…', fr: 'L’expert incline calmement la sonde en passant par la verticale…' },
    exam: { en: 'Exam in progress: the probe pivots about the contact point', fr: 'Examen en cours : la sonde pivote autour du point de contact' },
    stop: { en: 'Stop', fr: 'Arrêter' },
    play: { en: 'Play an exam', fr: 'Lancer un examen' },
    cross: { en: 'Cross the singularity', fr: 'Traverser la singularité' },
    joint: { en: 'Joint', fr: 'Articulation' },
    current: { en: 'q (current)', fr: 'q (actuel)' },
    back: { en: 'q from inverse model', fr: 'q par le modèle inverse' },
    tiltM: { en: 'Tilt from the matrix, acos(−T₃₃)', fr: 'Inclinaison par la matrice, acos(−T₃₃)' },
    tiltF: { en: 'Tilt from the formula', fr: 'Inclinaison par la formule' },
    tip: { en: 'Probe tip p (mm)', fr: 'Pointe de la sonde p (mm)' },
    rcmPos: { en: 'Contact point O (mm)', fr: 'Point de contact O (mm)' },
    detN: { en: 'det J (numerical)', fr: 'det J (numérique)' },
    detF: { en: 'det J (closed form)', fr: 'det J (formule)' },
    fd: { en: 'max |J − J finite differences|', fr: 'max |J − J différences finies|' },
    alphaCol: { en: 'α', fr: 'α' },
    rangeCol: { en: 'Tilt range with 1/κ ≥ 0.1', fr: 'Plage d’inclinaison avec 1/κ ≥ 0,1' },
    maxCol: { en: 'Max tilt 2α', fr: 'Inclinaison max 2α' },
    teresa: { en: 'TERESA', fr: 'TERESA' },
    proto: { en: 'first prototype', fr: 'premier prototype' },
    report: { en: 'this report', fr: 'ce rapport' },
    yours: { en: 'your α', fr: 'votre α' },
    detAxis: { en: 'q₄ (deg)', fr: 'q₄ (deg)' },
    rateX: { en: 'distance to the singularity, 180° − q₄ (deg)', fr: 'distance à la singularité, 180° − q₄ (deg)' },
    rateY: { en: 'wrist joint rate (rad/s)', fr: 'vitesse du poignet (rad/s)' },
    condX: { en: 'probe tilt θ (deg)', fr: 'inclinaison θ (deg)' },
    condY: { en: '1/κ', fr: '1/κ' },
    threshold: { en: '1/κ = 0.1', fr: '1/κ = 0,1' },
    singular: { en: 'singularity', fr: 'singularité' },
    expert: { en: 'expert gesture', fr: 'geste de l’expert' },
    robot: { en: 'robot', fr: 'robot' },
    tilt: { en: 'tilt (deg)', fr: 'incl. (deg)' },
    time: { en: 'time (s)', fr: 'temps (s)' },
    skin: { en: 'skin', fr: 'peau' }
};

/* ---------------------------------------------------------
   State
   --------------------------------------------------------- */
const LIMITS = [[-25, 25, 0.5], [-25, 25, 0.5], [-180, 180, 1], [-180, 180, 1], [-180, 180, 1], [-10, 20, 0.5]];
const PRESETS = {
    perp: [0, 0, 0, 180 * D, 0, 5],
    report: [10, -15, 30 * D, 120 * D, -40 * D, 5],
    max: [0, 0, 30 * D, 0, 0, 5]
};
const state = {
    q: [0, 0, 35 * D, 140 * D, 0, 5],
    alpha: K.ALPHA,
    highlight: -1,
    anim: null,          // {type, t0}
    wristSpeed: 0,
    lastQ: null,
    lastT: performance.now()
};

/* ---------------------------------------------------------
   Sliders
   --------------------------------------------------------- */
const sliderBox = $('#ot-sliders');
const sliders = [];
K.JOINT_NAMES.forEach((name, i) => {
    const prism = K.SIGMA[i] === 1;
    const row = document.createElement('label');
    row.className = 'ot-slider';
    row.innerHTML = `<span class="tag ${prism ? 'p' : 'r'}">${name}</span>
        <input type="range" min="${LIMITS[i][0]}" max="${LIMITS[i][1]}" step="${LIMITS[i][2]}" aria-label="${name}">
        <output></output>`;
    sliderBox.appendChild(row);
    const input = row.querySelector('input');
    input.addEventListener('input', () => {
        stopAnim();
        state.q[i] = prism ? +input.value : +input.value * D;
        setHighlight(i, false);
        update();
    });
    sliders.push({ row, input, out: row.querySelector('output') });
});
function syncSliders() {
    sliders.forEach((s, i) => {
        const prism = K.SIGMA[i] === 1;
        let v = prism ? state.q[i] : Math.atan2(Math.sin(state.q[i]), Math.cos(state.q[i])) / D;
        if (!prism && Math.abs(Math.abs(v) - 180) < 1e-6) v = state.q[i] < 0 ? -180 : 180;
        if (document.activeElement !== s.input) s.input.value = v;
        s.out.textContent = prism ? `${fmt(v, 1)} mm` : `${fmt(v, 1)}°`;
    });
}

/* ---------------------------------------------------------
   3D scene
   --------------------------------------------------------- */
const host = $('#ot-canvas');
const stage = host.parentElement;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.78;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 100);
const CAM0 = new THREE.Vector3(8.4, 4.6, 9.0), TARGET0 = new THREE.Vector3(0, 2.15, 0);
camera.position.copy(CAM0);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(TARGET0);
controls.enableDamping = true;
controls.minDistance = 1.5;
controls.maxDistance = 14;
controls.maxPolarAngle = Math.PI * 0.95;

scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
scene.environmentIntensity = 0.8;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 0.5));
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.position.set(3, 7, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
scene.add(sun);
const fill = new THREE.DirectionalLight(0xbfd6ff, 0.4);
fill.position.set(-4, 3, -3);
scene.add(fill);

// room: floor + examination table
const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: 0xb8bec8, roughness: 0.95 }));
floor.rotation.x = -Math.PI / 2;
floor.position.y = -10.9;
floor.receiveShadow = true;
scene.add(floor);
const grid = new THREE.GridHelper(18, 36, 0x8a919c, 0x9aa1ab);
grid.position.y = -10.89;
grid.material.transparent = true;
grid.material.opacity = 0.35;
scene.add(grid);

// robot root: local frame = world frame of the report (mm, z up)
const root = new THREE.Group();
root.rotation.x = -Math.PI / 2;
root.scale.setScalar(0.01);
scene.add(root);

// realistic materials (with the room environment map set below)
const M = {
    green: new THREE.MeshPhysicalMaterial({ color: 0x9fd39a, roughness: 0.55, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.5 }),
    pink: new THREE.MeshStandardMaterial({ color: 0xb88d93, roughness: 0.34, metalness: 0.7 }),        // pink anodised aluminium
    alu: new THREE.MeshStandardMaterial({ color: 0xc9c4c6, roughness: 0.28, metalness: 0.9 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xd0d3d8, roughness: 0.22, metalness: 0.95 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.45, metalness: 0.3 }),
    probe: new THREE.MeshStandardMaterial({ color: 0x5b6068, roughness: 0.45, metalness: 0.15 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb48a4e, roughness: 0.3, metalness: 0.95 }),
    whitePlastic: new THREE.MeshPhysicalMaterial({ color: 0xf3f2ee, roughness: 0.45, metalness: 0, transmission: 0.05, thickness: 4 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xd99c78, roughness: 0.75, transparent: true, opacity: 0.96 }),
    sheet: new THREE.MeshStandardMaterial({ color: 0x9fc3d6, roughness: 0.9 }),
    table: new THREE.MeshStandardMaterial({ color: 0x5d6878, roughness: 0.6, metalness: 0.3 }),
    gel: new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.1, transparent: true, opacity: 0.55 }),
    rcm: new THREE.MeshBasicMaterial({ color: 0xe5484d })
};
// braided sleeve texture for the cables
function braidTexture(base, line) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.strokeStyle = line; g.lineWidth = 3;
    for (let k = -64; k < 128; k += 8) {
        g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 64, 64); g.stroke();
        g.beginPath(); g.moveTo(k + 64, 0); g.lineTo(k, 64); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}
function braidMat(base, line, repeat) {
    const map = braidTexture(base, line);
    map.repeat.set(repeat, 2);
    return new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 1.2, roughness: 0.85, metalness: 0 });
}
M.blackBraid = braidMat('#1c1d20', '#3a3c42', 60);
M.greyBraid = braidMat('#9aa3ab', '#c6cdd3', 30);
M.whiteWire = new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.5 });

const HL_EMISSIVE = new THREE.Color(0x2f80ff);
const shadowy = m => { m.castShadow = true; m.receiveShadow = true; return m; };
function cyl(r, len, mat, seg = 32) {        // cylinder along local z, from z = 0 to z = len
    const g = new THREE.CylinderGeometry(r, r, Math.abs(len), seg);
    g.rotateX(Math.PI / 2);
    g.translate(0, 0, len / 2);
    return shadowy(new THREE.Mesh(g, mat));
}
function box(x, y, z, mat) { return shadowy(new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat)); }
// a bar of section w × t between two points (t along `side`)
function bar(a, b, w, t, mat, up = new THREE.Vector3(1, 0, 0)) {
    const d = b.clone().sub(a), len = d.length();
    const m = box(w, t, len, mat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    const z = d.normalize(), x = up.clone().sub(z.clone().multiplyScalar(up.dot(z))).normalize(), y = z.clone().cross(x);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    return m;
}
function tube(points, r, mat, seg = 64) {
    return shadowy(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), seg, r, 12), mat));
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// patient (torso) under the robot, skin = plane z = 0 at the contact point
const patient = new THREE.Group();
root.add(patient);
const torso = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), M.skin);
torso.scale.set(420, 230, 120);
torso.position.z = -120;
torso.receiveShadow = true;
patient.add(torso);
const sheet = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 64, 1, true, 0, Math.PI), M.sheet);
sheet.rotation.z = Math.PI / 2;
sheet.scale.set(245, 360, 135);
sheet.position.set(-470, 0, -125);
patient.add(sheet);
const tableTop = box(1500, 620, 40, M.table);
tableTop.position.set(-200, 0, -270);
patient.add(tableTop);
const tableLeg = box(160, 160, 800, M.table);
tableLeg.position.set(-200, 0, -690);
patient.add(tableLeg);
const gel = new THREE.Mesh(new THREE.CircleGeometry(38, 40), M.gel);
gel.position.z = 0.6;
patient.add(gel);

// ---------- static structure, modelled on photos of the real robot ----------
const housing = new THREE.Group();
root.add(housing);
const HOUSE_Z = 300, HOUSE_H = 64;
// white plastic ring placed on the patient around the contact point
const ringShape = new THREE.Shape();
ringShape.absarc(0, 0, 104, 0, Math.PI * 2, false);
const ringHole = new THREE.Path();
ringHole.absarc(0, 0, 72, 0, Math.PI * 2, true);
ringShape.holes.push(ringHole);
const ring = shadowy(new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape, { depth: 11, bevelEnabled: true, bevelThickness: 1.5, bevelSize: 1.5, bevelSegments: 2, curveSegments: 72 }), M.whitePlastic));
ring.position.z = 1;
housing.add(ring);
// chamfered housing, painted pale green, pink anodised base plate
const hShape = new THREE.Shape([V(-95, -125), V(132, -125), V(155, -102), V(155, 102), V(132, 125), V(-95, 125), V(-155, 65), V(-155, -65)].map(v => new THREE.Vector2(v.x, v.y)));
const shell = shadowy(new THREE.Mesh(new THREE.ExtrudeGeometry(hShape, { depth: HOUSE_H - 6, bevelEnabled: true, bevelThickness: 3, bevelSize: 3, bevelSegments: 3 }), M.green));
shell.position.z = HOUSE_Z + 3;
housing.add(shell);
const basePlate = shadowy(new THREE.Mesh(new THREE.ExtrudeGeometry(hShape, { depth: 6, bevelEnabled: false }), M.pink));
basePlate.scale.set(0.97, 0.97, 1);
basePlate.position.z = HOUSE_Z - 3;
housing.add(basePlate);
const topBox = box(110, 90, 26, M.green);
topBox.position.set(-70, 35, HOUSE_Z + HOUSE_H + 13);
housing.add(topBox);
// label as on the real robot
(() => {
    const c = document.createElement('canvas');
    c.width = 640; c.height = 170;
    const g = c.getContext('2d');
    g.fillStyle = '#f3efe2'; g.fillRect(0, 0, 640, 170);
    g.fillStyle = '#1b1b1b';
    g.font = 'bold 50px "Times New Roman", serif'; g.fillText('ROBOT', 30, 64);
    g.font = '42px "Times New Roman", serif'; g.fillText('•  OTELO Robot with its cable', 60, 132);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(150, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
    lab.position.set(40, -128.4, HOUSE_Z + HOUSE_H / 2);
    lab.rotation.x = Math.PI / 2;
    housing.add(lab);
})();
// cable gland and the thick braided cable
const gland = new THREE.Group();
gland.position.set(95, -45, HOUSE_Z + HOUSE_H);
housing.add(gland);
const nut = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(36, 36, 16, 6).rotateX(Math.PI / 2).translate(0, 0, 8), M.metal));
gland.add(nut);
const glandBody = cyl(31, 46, M.metal); glandBody.position.z = 16; gland.add(glandBody);
[22, 30, 38, 46].forEach(z => { const r = shadowy(new THREE.Mesh(new THREE.TorusGeometry(31.5, 1.6, 6, 40), M.metal)); r.position.z = z; gland.add(r); });
const glandCap = cyl(27, 18, M.metal); glandCap.position.z = 62; gland.add(glandCap);
housing.add(tube([V(95, -45, HOUSE_Z + 140), V(95, -40, HOUSE_Z + 175), V(40, 10, HOUSE_Z + 215), V(-110, 70, HOUSE_Z + 205),
    V(-230, 110, HOUSE_Z + 90), V(-280, 150, HOUSE_Z - 120), V(-250, 230, -60), V(-120, 330, -110), V(80, 360, -140)], 21, M.blackBraid, 160));
// side bar with its knob, three handle rods, angled struts down to the ring
const sideBar = bar(V(-150, -112, HOUSE_Z + 14), V(-262, -112, HOUSE_Z + 14), 16, 10, M.green, V(0, 0, 1));
housing.add(sideBar);
const knob = cyl(13, 14, M.dark); knob.rotation.x = Math.PI / 2; knob.position.set(-262, -105, HOUSE_Z + 14); housing.add(knob);
const RODS = [V(-262, -112, 0), V(172, -112, 0), V(40, 150, 0)];
RODS.forEach((r, i) => {
    const rod = cyl(6, HOUSE_Z + 250 - 80, M.alu, 20);
    rod.position.set(r.x, r.y, 80);
    housing.add(rod);
    const capTop = cyl(6.5, 6, M.alu, 20); capTop.position.set(r.x, r.y, HOUSE_Z + 250); housing.add(capTop);
    if (i > 0) {            // clamp to the housing
        const inner = V(r.x * 0.86, r.y * 0.86, HOUSE_Z + 20);
        housing.add(bar(V(r.x, r.y, HOUSE_Z + 20), inner, 14, 14, M.green, V(0, 0, 1)));
    }
    const foot = box(22, 22, 16, M.alu); foot.position.set(r.x, r.y, 80); housing.add(foot);
    const a = Math.atan2(r.y, r.x);
    housing.add(bar(V(r.x, r.y, 76), V(96 * Math.cos(a), 96 * Math.sin(a), 13), 14, 6, M.alu, V(0, 0, 1)));
});
// P1 guide rods under the housing
[-60, 60].forEach(y => {
    const rail = cyl(5, 230, M.metal, 16);
    rail.rotation.y = Math.PI / 2;
    rail.position.set(-115, y, 290);
    housing.add(rail);
});
// white wires and grey sleeve bundles from the base plate (fixed end)
const wireRoot = V(-30, 70, HOUSE_Z - 4), sleeveRoot = V(70, 95, HOUSE_Z - 4);

// ---------- moving parts ----------
const parts = { p1: new THREE.Group(), p2: new THREE.Group(), f3: new THREE.Group(), f4: new THREE.Group(), f5: new THREE.Group(), f6: new THREE.Group() };
root.add(parts.p1, parts.p2);
[parts.f3, parts.f4, parts.f5, parts.f6].forEach(g => { g.matrixAutoUpdate = false; root.add(g); });
const pickable = [];          // meshes that show a tooltip, with userData.joint
const jointMeshes = [[], [], [], [], [], []];
function tagJoint(mesh, j) {
    mesh.userData.joint = j;
    pickable.push(mesh);
    jointMeshes[j].push(mesh);
    mesh.material = mesh.material.clone();
    return mesh;
}
function untag(mesh) {
    jointMeshes.forEach((l, j) => { jointMeshes[j] = l.filter(m => m !== mesh); });
    const i = pickable.indexOf(mesh); if (i >= 0) pickable.splice(i, 1);
}

// P1 slide (moves along x) carrying the P2 guide rods
const car1 = tagJoint(box(54, 170, 12, M.pink), 0);
car1.position.z = 282;
parts.p1.add(car1);
[-18, 18].forEach(x => {
    const rail = cyl(4, 160, M.metal, 12);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(x, 80, 272);
    parts.p1.add(rail);
});
// P2 slide (moves along y) holding the R1 motor
const car2 = tagJoint(box(64, 56, 14, M.pink), 1);
car2.position.z = 262;
parts.p2.add(car2);
const r1stator = tagJoint(cyl(30, 30, M.pink), 2);
r1stator.position.z = 226;
parts.p2.add(r1stator);
const r1band = cyl(31, 5, M.dark); r1band.position.z = 238; parts.p2.add(r1band);

// wrist dimensions (mm, from the photos, approximate)
const RA = 125, RB = 70;          // label anchors: R2 motor middle ≈ 175 mm, R3 ring ≈ 80 mm from the RCM
const R2_IN = 118, R2_OUT = 232, R2_R = 27;     // big R2 motor cylinder along its axis
const R3_C = 78;                                  // centre of the R3 ring on the probe axis
// R1 rotor flange (frame 3: z3 points down, "up" is local −z)
const r1flange = tagJoint(cyl(31, 9, M.pink), 2);
r1flange.position.z = -226 + 9 - 9;
parts.f3.add(r1flange);
// R2 motor (frame 4, along its axis z4 which passes through the RCM)
const r2motor = tagJoint(cyl(R2_R, -(R2_OUT - R2_IN), M.pink), 3);
r2motor.position.z = -R2_IN;
parts.f4.add(r2motor);
const r2capTop = cyl(R2_R - 2, -10, M.alu); r2capTop.position.z = -R2_OUT; parts.f4.add(r2capTop);
[-150, -196].forEach(z => { const g = shadowy(new THREE.Mesh(new THREE.TorusGeometry(R2_R + 0.3, 0.9, 6, 48), M.dark)); g.position.z = z; parts.f4.add(g); });
const r2out = cyl(R2_R + 3, 14, M.pink); r2out.position.z = -R2_IN; parts.f4.add(r2out);
// R3: brass probe holder (frame 5, turns with q5)
const cup = new THREE.Group();
parts.f5.add(cup);
const cupOuter = tagJoint(shadowy(new THREE.Mesh(new THREE.CylinderGeometry(25, 25, 62, 40, 1, true).rotateX(Math.PI / 2).translate(0, 0, -R3_C + 6), M.brass)), 4);
cupOuter.material.side = THREE.DoubleSide;
cup.add(cupOuter);
const cupLip = tagJoint(shadowy(new THREE.Mesh(new THREE.TorusGeometry(25, 2.6, 8, 40), M.brass)), 4);
cupLip.position.z = -R3_C - 25;
cup.add(cupLip);
const cupSlot = box(6, 3, 30, M.dark); cupSlot.position.set(0, 25.5, -R3_C + 4); cup.add(cupSlot);
// ultrasound probe held in the cup (frame 6: origin = tip, body along −z, image plane = x6 z6)
const probeBody = tagJoint(cyl(19, -120, M.probe), 5);
probeBody.position.z = -16;
parts.f6.add(probeBody);
const probeCable = tagJoint(cyl(5, -40, M.dark), 5);
probeCable.position.z = -136;
parts.f6.add(probeCable);
const headGeo = new THREE.CapsuleGeometry(8, 30, 6, 16);
headGeo.rotateZ(Math.PI / 2);
const probeHead = tagJoint(shadowy(new THREE.Mesh(headGeo, M.dark)), 5);
probeHead.scale.set(1, 1.15, 1.3);
probeHead.position.z = -9;
parts.f6.add(probeHead);
const probeNeck = tagJoint(shadowy(new THREE.Mesh(new THREE.CylinderGeometry(19, 21, 10, 28).rotateX(Math.PI / 2), M.probe)), 5);
probeNeck.position.z = -20;
parts.f6.add(probeNeck);
// ultrasound beam (fan in the x6 z6 plane, into the patient)
const beam = (() => {
    const shape = new THREE.Shape();
    const n = 24, depth = 115, half = 32 * D;
    shape.moveTo(-14, 0);
    for (let k = 0; k <= n; k++) {
        const a = -half + 2 * half * k / n;
        shape.lineTo(depth * Math.sin(a), depth * Math.cos(a));
    }
    shape.lineTo(14, 0);
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(Math.PI / 2);          // shape y → +z (into the patient)
    const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthTest: false, depthWrite: false });
    const m = new THREE.Mesh(g, mat);
    m.renderOrder = 10;
    // scan lines
    const pts = [];
    for (let k = 0; k <= 8; k++) {
        const a = -half + 2 * half * k / 8;
        pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(depth * Math.sin(a), 0, depth * Math.cos(a)));
    }
    const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.5, depthTest: false }));
    lines.renderOrder = 11;
    m.add(lines);
    return m;
})();
parts.f6.add(beam);

// joint axes through the RCM (world), RCM marker, frames, reachable cone
const axesGroup = new THREE.Group();
root.add(axesGroup);
function axisLine(color) {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]);
    const l = new THREE.Line(g, new THREE.LineDashedMaterial({ color, dashSize: 8, gapSize: 5, depthTest: false, transparent: true }));
    l.renderOrder = 12;
    axesGroup.add(l);
    return l;
}
const axisLines = [axisLine(0x3b82f6), axisLine(0x8b5cf6), axisLine(0xf97316)];
const rcmDot = new THREE.Mesh(new THREE.SphereGeometry(6, 20, 14), M.rcm);
rcmDot.material.depthTest = false;
rcmDot.renderOrder = 13;
rcmDot.userData.rcm = true;
pickable.push(rcmDot);
root.add(rcmDot);

function triad(len) {
    const g = new THREE.Group();
    [[1, 0, 0, 0xe5484d], [0, 1, 0, 0x22a559], [0, 0, 1, 0x3b82f6]].forEach(([x, y, z, c]) => {
        const a = new THREE.ArrowHelper(new THREE.Vector3(x, y, z), new THREE.Vector3(), len, c, len * 0.18, len * 0.09);
        a.line.material.depthTest = false; a.cone.material.depthTest = false;
        a.renderOrder = 14;
        g.add(a);
    });
    return g;
}
const worldTriad = triad(70);
root.add(worldTriad);
const probeTriad = triad(55);
parts.f6.add(probeTriad);

let cone = null;
function buildCone() {
    if (cone) { root.remove(cone); cone.geometry.dispose(); }
    const tilt = Math.min(2 * state.alpha, 89.5 * D);
    const h = 150, r = h * Math.tan(tilt);
    const g = new THREE.ConeGeometry(Math.min(r, 600), h, 48, 1, true);
    g.rotateX(-Math.PI / 2);          // apex towards −z
    g.translate(0, 0, h / 2);
    g.rotateX(Math.PI);               // apex at origin, opening towards +z
    g.translate(0, 0, 0);
    cone = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
    cone.visible = $('#v-cone').checked;
    root.add(cone);
}

// alpha-dependent parts of the wrist: L-bracket (frame 3) and lower link, R3 ring, Harmonic Drive motor (frame 4)
let wristDyn = [];
function harmonicDriveLabel() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#c9ccd1'; g.fillRect(0, 0, 512, 128);
    g.fillStyle = '#1b1b1b'; g.fillRect(0, 0, 150, 128);
    g.fillStyle = '#e8e8e8'; g.font = 'bold 22px Arial'; g.fillText('282261', 18, 74);
    g.fillStyle = '#1aa6e0'; g.fillRect(300, 0, 212, 128);
    g.fillStyle = '#0b0b0b'; g.font = 'italic bold 40px Arial'; g.fillText('HarmonicDrive', 160, 78);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}
const HD_TEX = harmonicDriveLabel();
function buildArcs() {
    wristDyn.forEach(m => { m.parent.remove(m); m.traverse(o => { untag(o); if (o.geometry) o.geometry.dispose(); }); });
    wristDyn = [];
    const al = state.alpha, s = Math.sin(al), c = Math.cos(al);
    const add = (parent, m, j) => { if (j !== undefined) tagJoint(m, j); parent.add(m); wristDyn.push(m); return m; };
    // frame 3: up = −z ; direction of the R2 axis away from the RCM: d4 = (0, s, −c)
    const d4 = V(0, s, -c);
    const top = d4.clone().multiplyScalar(R2_OUT + 6);
    const y1 = top.y + 18;
    add(parts.f3, bar(V(0, -18, -217), V(0, y1, -217), 46, 12, M.pink, V(1, 0, 0)), 2);
    add(parts.f3, bar(V(0, y1, -217), top.clone().add(V(0, 8, 0)), 46, 12, M.pink, V(1, 0, 0)), 2);
    add(parts.f3, bar(V(0, y1 - 6, -217), top.clone().add(V(0, -6, 0)), 46, 8, M.pink, V(1, 0, 0)), 2);
    // frame 4: probe axis direction away from the RCM d5 = (0, s, −c), R3 ring centre
    const d5 = V(0, s, -c);
    const C = d5.clone().multiplyScalar(R3_C);
    const ringGeo = new THREE.TorusGeometry(34, 10, 16, 48);
    const r3ring = shadowy(new THREE.Mesh(ringGeo, M.pink));
    r3ring.position.copy(C);
    r3ring.quaternion.setFromUnitVectors(V(0, 0, 1), d5);
    add(parts.f4, r3ring, 4);
    // lower link: from the R2 output down the −x side to the R3 ring
    const p0 = V(-30, 0, -R2_IN + 2), p1 = V(-38, C.y * 0.45, -R2_IN + 10 + (C.z + R2_IN) * 0.3), p2 = C.clone().add(V(-40, 0, 0));
    add(parts.f4, bar(V(0, 0, -R2_IN + 2), p0, 30, 14, M.pink, V(0, 0, 1)), 3);
    add(parts.f4, bar(p0, p1, 34, 14, M.pink, V(1, 0, 0)), 3);
    add(parts.f4, bar(p1, p2, 34, 14, M.pink, V(1, 0, 0)), 3);
    // Harmonic Drive motor beside the probe holder, parallel to the probe axis
    const off = V(42, 0, 0).add(d5.clone().multiplyScalar(-6));
    const hd = new THREE.Group();
    hd.position.copy(C).add(V(44, 0, 0));
    hd.quaternion.setFromUnitVectors(V(0, 0, 1), d5);
    add(parts.f4, hd);
    const hdBody = cyl(13, 90, new THREE.MeshStandardMaterial({ map: HD_TEX, roughness: 0.35, metalness: 0.6 }));
    hdBody.position.z = -10;
    hdBody.geometry.rotateZ(Math.PI / 2);
    hd.add(hdBody);
    const hdEnd = cyl(14.5, 34, M.dark); hdEnd.position.z = 80; hd.add(hdEnd);
    const hdFlange = cyl(16, 8, M.metal); hdFlange.position.z = -14; hd.add(hdFlange);
    tagJoint(hdBody, 4);
    add(parts.f4, bar(C.clone().add(V(20, 0, 0)), C.clone().add(V(36, 0, 0)), 20, 20, M.pink, V(0, 0, 1)), 4);
    void off;
    // grey sleeve from the R2 motor to the Harmonic Drive motor (same body)
    const q0 = V(R2_R, 0, -R2_IN - 40), q3 = C.clone().add(V(44, 0, 0)).add(d5.clone().multiplyScalar(118));
    add(parts.f4, tube([q0, q0.clone().add(V(30, 10, 10)), q3.clone().add(V(20, 0, -20)), q3], 7, M.greyBraid, 40));
    buildCone();
    applyHighlight();
}

// cables from the housing to the moving wrist, rebuilt when the robot moves
const cableA = new THREE.Mesh(new THREE.BufferGeometry(), M.greyBraid);
const cableB = new THREE.Mesh(new THREE.BufferGeometry(), M.whiteWire);
const cableC = new THREE.Mesh(new THREE.BufferGeometry(), M.whiteWire);
[cableA, cableB, cableC].forEach(m => { shadowy(m); housing.add(m); });
function updateCables(T, q) {
    const p = (Tj, v) => v.clone().applyMatrix4(m4(Tj));
    const r2top = p(T[3], V(0, 0, -R2_OUT + 20));
    const r2side = p(T[3], V(-R2_R, 0, -R2_IN - 60));
    const r1 = V(q[0] + 30, q[1], 236);
    const mid = r2top.clone().lerp(sleeveRoot, 0.5).add(V(0, 0, -30));
    cableA.geometry.dispose();
    cableA.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([sleeveRoot, sleeveRoot.clone().add(V(0, -10, -30)), mid, r2top]), 40, 9, 10);
    cableB.geometry.dispose();
    cableB.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([wireRoot, wireRoot.clone().add(V(10, -20, -25)), r1.clone().add(V(10, 30, 5)), r1]), 30, 4, 8);
    cableC.geometry.dispose();
    cableC.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([wireRoot.clone().add(V(14, 0, 0)), wireRoot.clone().add(V(30, -40, -40)), r2side.clone().lerp(wireRoot, 0.4), r2side]), 40, 4, 8);
}

// HTML labels
const labelLayer = document.createElement('div');
labelLayer.className = 'ot-label-layer';
stage.appendChild(labelLayer);
const labels = ['P1', 'P2', 'R1', 'R2', 'R3', 'P3', 'RCM'].map(t => {
    const el = document.createElement('div');
    el.className = 'ot-label3d' + (t === 'RCM' ? ' rcm' : '');
    el.textContent = t;
    el.style.position = 'absolute';
    labelLayer.appendChild(el);
    return { el, pos: new THREE.Vector3() };
});

/* ---------------------------------------------------------
   Apply q to the 3D model
   --------------------------------------------------------- */
const m4 = T => new THREE.Matrix4().set(...T[0], ...T[1], ...T[2], ...T[3]);
let current = null;      // cached kinematics for the panels
function pose() {
    const q = state.q, al = state.alpha;
    const T = K.frames(q, al);
    parts.p1.position.set(q[0], 0, 0);
    parts.p2.position.set(q[0], q[1], 0);
    parts.f3.matrix.copy(m4(T[2]));
    parts.f4.matrix.copy(m4(T[3]));
    parts.f5.matrix.copy(m4(T[4]));
    parts.f6.matrix.copy(m4(T[5]));
    [parts.f3, parts.f4, parts.f5, parts.f6].forEach(g => g.matrixWorldNeedsUpdate = true);

    const O = new THREE.Vector3(q[0], q[1], 0);
    const z = j => new THREE.Vector3(T[j][0][2], T[j][1][2], T[j][2][2]);
    [2, 3, 4].forEach((j, k) => {
        const l = axisLines[k];
        const a = O.clone().addScaledVector(z(j), -320), b = O.clone().addScaledVector(z(j), 60);
        l.geometry.setFromPoints([a, b]);
        l.computeLineDistances();
    });
    rcmDot.position.copy(O);
    gel.position.set(q[0], q[1], 0.6);
    if (cone) cone.position.copy(O);

    const u = z(5);
    labels[0].pos.set(q[0], -95, 282);
    labels[1].pos.set(q[0] + 40, q[1], 262);
    labels[2].pos.set(q[0] + 40, q[1], 230);
    labels[3].pos.copy(O).addScaledVector(z(3), -RA - 50);
    labels[4].pos.copy(O).addScaledVector(z(4), -RB - 10).add(new THREE.Vector3(0, 0, 0));
    labels[5].pos.copy(O).addScaledVector(u, q[5] - 60);
    labels[6].pos.copy(O).add(new THREE.Vector3(0, 0, -22));

    updateCables(T, q);
    current = { T, q: q.slice(), al };
}

/* ---------------------------------------------------------
   Highlight a joint
   --------------------------------------------------------- */
function applyHighlight() {
    jointMeshes.forEach((list, j) => list.forEach(m => {
        if (!m.material.emissive) return;
        m.material.emissive.copy(j === state.highlight ? HL_EMISSIVE : new THREE.Color(0x000000));
        m.material.emissiveIntensity = j === state.highlight ? 0.55 : 0;
    }));
    sliders.forEach((s, i) => s.row.classList.toggle('hl', i === state.highlight));
    document.querySelectorAll('.ot-joint').forEach(b => b.classList.toggle('is-active', +b.dataset.joint === state.highlight));
}
let hlTimer = null;
function setHighlight(j, autoClear = true) {
    state.highlight = j;
    applyHighlight();
    clearTimeout(hlTimer);
    if (autoClear) hlTimer = setTimeout(() => { state.highlight = -1; applyHighlight(); }, 4000);
}

/* ---------------------------------------------------------
   Panels: HUD, status, DH table, matrices, checks
   --------------------------------------------------------- */
const deg = r => fmt(r / D, 1) + '°';
function updateHud() {
    const q4 = state.q[3], al = state.alpha;
    const tilt = K.tiltDeg(q4, al);
    $('#hud-tilt').textContent = fmt(tilt, 1) + '°';
    $('#hud-det').textContent = fmt(K.detFormula(q4, al), 4);
    $('#hud-cond').textContent = fmt(K.invCond(q4, al), 3);
    $('#hud-rate').textContent = fmt(state.wristSpeed, 2) + ' rad/s';

    const st = $('#ot-status');
    let msg = '', cls = '';
    if (state.anim && state.anim.type === 'cross' && state.wristSpeed > 3) { msg = tr(TXT.overSpeed).replace('{v}', fmt(state.wristSpeed, 1)); cls = 'danger'; }
    else if (tilt < 1.5) { msg = tr(TXT.central); cls = 'danger'; }
    else if (tilt < 10) { msg = tr(TXT.nearCentral); cls = 'warn'; }
    else if (tilt > 2 * al / D - 2) { msg = tr(TXT.peripheral); cls = 'warn'; }
    else if (state.anim && state.anim.type === 'cross') { msg = tr(TXT.crossing); }
    else if (state.anim && state.anim.type === 'exam') { msg = tr(TXT.exam); }
    else if (state.q[5] < 0) { msg = tr(TXT.lifted); }
    st.className = 'ot-status' + (cls ? ' ' + cls : '');
    st.innerHTML = msg ? `<i class='bx ${cls ? 'bx-error' : 'bx-info-circle'}'></i>${msg}` : '';
}

function updateTables() {
    if (!current) return;
    const { T, q, al } = current;
    const DH = K.dhTable(q, al);
    const sym = ['q₁', 'q₂', 'q₃', 'q₄', 'q₅', 'q₆'];
    const val = j => K.SIGMA[j] ? `${sym[j]} = ${fmt(q[j], 1)} mm` : `${sym[j]} = ${deg(q[j])}`;
    const angle = (v, isAlpha) => {
        if (Math.abs(v - al) < 1e-9 && isAlpha) return `α = ${fmt(al / D, 1)}°`;
        return `${fmt(v / D, 0)}°`;
    };
    let h = `<thead><tr><th>j</th><th>${tr(TXT.joint)}</th><th>σ<sub>j</sub></th><th>α<sub>j</sub></th><th>d<sub>j</sub></th><th>θ<sub>j</sub></th><th>r<sub>j</sub></th></tr></thead><tbody>`;
    DH.forEach((row, j) => {
        const prism = K.SIGMA[j] === 1;
        h += `<tr class="${j === state.highlight ? 'hl' : ''}"><td>${j + 1}</td><td>${K.JOINT_NAMES[j]}</td><td>${K.SIGMA[j]}</td>
            <td>${angle(row[0], true)}</td><td>0</td>
            <td class="${prism ? '' : 'var'}">${prism ? angle(row[2]) : val(j)}</td>
            <td class="${prism ? 'var' : ''}">${prism ? val(j) : '0'}</td></tr>`;
    });
    $('#dh-table').innerHTML = h + '</tbody>';

    const T6 = T[5];
    $('#m-T6').innerHTML = T6.map(r => r.map((v, c) => `<span class="${Math.abs(v) < 5e-5 ? 'z' : ''}">${fmt(v, c === 3 ? 2 : 4)}</span>`).join('')).join('');
    const tiltM = Math.acos(Math.max(-1, Math.min(1, -T6[2][2]))) / D;
    const p = [T6[0][3], T6[1][3], T6[2][3]];
    $('#fk-checks').innerHTML = `
        <div><span>${tr(TXT.tiltM)}</span><b>${fmt(tiltM, 2)}°</b></div>
        <div><span>${tr(TXT.tiltF)}</span><b>${fmt(K.tiltDeg(q[3], al), 2)}°</b></div>
        <div><span>${tr(TXT.rcmPos)}</span><b>(${fmt(q[0], 1)}, ${fmt(q[1], 1)}, 0)</b></div>
        <div><span>${tr(TXT.tip)}</span><b>(${p.map(v => fmt(v, 1)).join(', ')})</b></div>`;

    // inverse model round trip (pick the aspect with the sign of q4)
    const wq4 = Math.atan2(Math.sin(q[3]), Math.cos(q[3]));
    const qi = K.inverse(T6, al, wq4 < 0 ? -1 : 1);
    const wrap = x => Math.atan2(Math.sin(x), Math.cos(x));
    let ik = `<thead><tr><th>${tr(TXT.joint)}</th><th>${tr(TXT.current)}</th><th>${tr(TXT.back)}</th><th></th></tr></thead><tbody>`;
    const singular = Math.abs(Math.sin(q[3])) < 1e-3;
    q.forEach((v, j) => {
        const prism = K.SIGMA[j] === 1;
        const a = prism ? v : wrap(v), b = prism ? qi[j] : wrap(qi[j]);
        let ok = prism ? Math.abs(a - b) < 1e-6 : Math.abs(wrap(a - b)) < 1e-6;
        let mark = ok ? '✓' : '≠';
        if (!ok && singular && (j === 2 || j === 4)) mark = 'q₃+q₅ ✓';
        ik += `<tr><td>${K.JOINT_NAMES[j]}</td><td>${prism ? fmt(a, 2) + ' mm' : fmt(a / D, 2) + '°'}</td><td>${prism ? fmt(b, 2) + ' mm' : fmt(b / D, 2) + '°'}</td><td class="${ok || mark !== '≠' ? 'ok' : ''}">${mark}</td></tr>`;
    });
    $('#ik-table').innerHTML = ik + '</tbody>';

    const { J } = K.jacobian(q, al);
    $('#m-J').innerHTML = J.map(r => r.map(v => `<span class="${Math.abs(v) < 5e-5 ? 'z' : ''}">${fmt(v, 3)}</span>`).join('')).join('');
    // finite differences of the forward model
    const h0 = 1e-6, p0 = [T6[0][3], T6[1][3], T6[2][3]];
    let err = 0;
    for (let j = 0; j < 6; j++) {
        const dq = q.slice(); dq[j] += h0;
        const T1 = K.frames(dq, al)[5];
        const dR = [0, 1, 2].map(r => [0, 1, 2].map(c => (T1[r][c] - T6[r][c]) / h0));
        const W = [0, 1, 2].map(r => [0, 1, 2].map(c => dR[r][0] * T6[c][0] + dR[r][1] * T6[c][1] + dR[r][2] * T6[c][2]));
        const col = [(T1[0][3] - p0[0]) / h0, (T1[1][3] - p0[1]) / h0, (T1[2][3] - p0[2]) / h0, W[2][1], W[0][2], W[1][0]];
        col.forEach((v, i) => { err = Math.max(err, Math.abs(v - J[i][j])); });
    }
    $('#j-checks').innerHTML = `
        <div><span>${tr(TXT.detN)}</span><b>${fmt(K.det(J), 4)}</b></div>
        <div><span>${tr(TXT.detF)}</span><b>${fmt(K.detFormula(q[3], al), 4)}</b></div>
        <div><span>${tr(TXT.fd)}</span><b>${err.toExponential(1)}</b></div>`;
}

let panelsQueued = false;
function update() {
    pose();
    syncSliders();
    updateHud();
    if (!panelsQueued) {
        panelsQueued = true;
        requestAnimationFrame(() => { panelsQueued = false; updateTables(); drawDet(); drawPad(); });
    }
}

/* ---------------------------------------------------------
   Animations
   --------------------------------------------------------- */
const btnExam = document.querySelector('[data-anim="exam"]');
const btnCross = document.querySelector('[data-anim="cross"]');
function animLabels() {
    btnExam.innerHTML = state.anim && state.anim.type === 'exam' ? `<i class='bx bx-stop'></i> ${tr(TXT.stop)}` : `<i class='bx bx-play'></i> ${tr(TXT.play)}`;
    btnCross.innerHTML = state.anim && state.anim.type === 'cross' ? `<i class='bx bx-stop'></i> ${tr(TXT.stop)}` : `<i class='bx bx-error'></i> ${tr(TXT.cross)}`;
}
function stopAnim() {
    if (!state.anim) return;
    state.anim = null;
    animLabels();
}
function startAnim(type) {
    if (state.anim && state.anim.type === type) { stopAnim(); return; }
    state.anim = { type, t0: performance.now(), from: state.q.slice(), x6: null };
    animLabels();
}
btnExam.addEventListener('click', () => startAnim('exam'));
btnCross.addEventListener('click', () => startAnim('cross'));

// rotation matrix that takes a to b (unit vectors), Rodrigues
function rotBetween(a, b) {
    const v = a.clone().cross(b), s = v.length(), c = a.dot(b);
    if (s < 1e-9) return c > 0 ? new THREE.Matrix3() : new THREE.Matrix3().set(1, 0, 0, 0, -1, 0, 0, 0, -1);
    const k = v.divideScalar(s), th = Math.atan2(s, c);
    return new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationAxis(k, th));
}
// probe direction (tilt θ, azimuth φ of the probe BODY seen from above), spin ψ → joints by the inverse model
function solveDirection(theta, phi, psi, q1, q2, q6, prev) {
    const body = new THREE.Vector3(Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta));
    const u = body.clone().negate();
    const R = rotBetween(new THREE.Vector3(0, 0, -1), u);
    const x6 = new THREE.Vector3(Math.cos(psi), Math.sin(psi), 0).applyMatrix3(R).normalize();
    const y6 = u.clone().cross(x6);
    const T6 = [
        [x6.x, y6.x, u.x, q1 + q6 * u.x],
        [x6.y, y6.y, u.y, q2 + q6 * u.y],
        [x6.z, y6.z, u.z, q6 * u.z],
        [0, 0, 0, 1]
    ];
    const wrap = x => Math.atan2(Math.sin(x), Math.cos(x));
    const cands = [1, -1].map(s => K.inverse(T6, state.alpha, s));
    const dist = c => [2, 3, 4].reduce((s, j) => s + Math.abs(wrap(c[j] - prev[j])), 0);
    const best = dist(cands[0]) <= dist(cands[1]) ? cands[0] : cands[1];
    // keep q3, q5 continuous with the previous values
    [2, 4].forEach(j => { best[j] = prev[j] + wrap(best[j] - prev[j]); });
    return best;
}
const tiltToQ4 = (th, al) => Math.acos(Math.max(-1, Math.min(1, (Math.cos(al) ** 2 - Math.cos(th)) / Math.sin(al) ** 2)));

function stepAnim(now) {
    const a = state.anim;
    if (!a) return;
    const t = (now - a.t0) / 1000;
    if (a.type === 'exam') {
        const blend = Math.min(1, t / 1.5);               // ease in from the current pose
        const theta = (24 + 14 * Math.sin(t * 0.7)) * D;
        const phi = t * 0.45;
        const psi = 0.5 * Math.sin(t * 0.33);
        const q1 = 12 * Math.sin(t * 0.25), q2 = 9 * Math.sin(t * 0.31 + 1);
        const q6 = 6 + 3 * Math.sin(t * 1.1);
        const target = solveDirection(theta, phi, psi, q1, q2, q6, state.q);
        const e = blend * blend * (3 - 2 * blend);
        state.q = state.q.map((v, j) => {
            if (blend >= 1) return target[j];
            const wrap = x => Math.atan2(Math.sin(x), Math.cos(x));
            const d = K.SIGMA[j] ? target[j] - v : wrap(target[j] - v);
            return v + d * Math.min(1, e + 0.06);
        });
    } else if (a.type === 'cross') {
        // calm gesture: the probe tilts from 30° on one side to 30° on the other, passing 1.5° from the vertical
        const T = 7, s = Math.min(1, t / T);
        const x = (-30 + 60 * s) * D, y = 1.5 * D;
        const theta = Math.hypot(x, y), phi = Math.atan2(y, x);
        state.q = solveDirection(theta, phi, 0, 0, 0, 5, state.q);
        if (t > T + 1.2) stopAnim();
    } else if (a.type === 'wiggle') {
        const j = a.joint, base = a.from[j];
        const amp = K.SIGMA[j] ? 18 : (j === 3 ? 30 * D : 50 * D);
        const s = Math.sin(t * 2.6) * amp * Math.min(1, t * 2) * Math.max(0, 1 - (t - 3) / 0.6);
        state.q = a.from.slice();
        state.q[j] = K.SIGMA[j] ? Math.max(LIMITS[j][0], Math.min(LIMITS[j][1], base + s)) : base + s;
        if (t > 3.6) { state.q = a.from.slice(); stopAnim(); }
    }
    update();
}

/* ---------------------------------------------------------
   Presets, display toggles, tabs
   --------------------------------------------------------- */
document.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
    stopAnim();
    const target = PRESETS[b.dataset.preset].slice();
    tween(target);
    if (b.hasAttribute('data-scroll')) $('#ot-lab').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
}));
let tweenData = null;
function tween(target) {
    const wrap = x => Math.atan2(Math.sin(x), Math.cos(x));
    const from = state.q.slice();
    const to = target.map((v, j) => K.SIGMA[j] ? v : from[j] + wrap(v - from[j]));
    // keep +180° rather than −180° when the target asks for it
    tweenData = { from, to, t0: performance.now(), dur: reduceMotion ? 1 : 900, exact: target };
}
function stepTween(now) {
    if (!tweenData) return;
    const s = Math.min(1, (now - tweenData.t0) / tweenData.dur);
    const e = s < 0.5 ? 2 * s * s : 1 - (-2 * s + 2) ** 2 / 2;
    state.q = tweenData.from.map((v, j) => v + (tweenData.to[j] - v) * e);
    if (s >= 1) { state.q = tweenData.exact.slice(); tweenData = null; }
    update();
}

const vis = (id, fn) => { const el = $(id); el.addEventListener('change', () => fn(el.checked)); fn(el.checked); };
vis('#v-axes', on => { axesGroup.visible = on; rcmDot.visible = true; });
vis('#v-frames', on => { worldTriad.visible = on; probeTriad.visible = on; });
vis('#v-beam', on => { beam.visible = on; });
vis('#v-cone', on => { if (cone) cone.visible = on; });
vis('#v-labels', on => labelLayer.classList.toggle('off', !on));
vis('#v-patient', on => { patient.visible = on; });
vis('#v-housing', on => { housing.visible = on; });

const alphaIn = $('#alpha');
alphaIn.addEventListener('input', () => {
    state.alpha = +alphaIn.value * D;
    $('#alpha-v').textContent = fmt(+alphaIn.value, 1) + '°';
    buildArcs();
    update();
    drawCond(); drawRate(); updateCondTable(); padMap = null;
});
$('#alpha-reset').addEventListener('click', () => { alphaIn.value = K.ALPHA_DEG; alphaIn.dispatchEvent(new Event('input')); });
$('#cam-reset').addEventListener('click', () => { camera.position.copy(CAM0); controls.target.copy(TARGET0); });

document.querySelectorAll('.ot-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.ot-tab').forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    document.querySelectorAll('.ot-tabpanel').forEach(p => {
        const on = p.dataset.panel === tab.dataset.tab;
        p.hidden = !on; p.classList.toggle('is-active', on);
    });
    if (tab.dataset.tab === 'tele') { padMap = null; drawPad(); }
}));

// anatomy cards: highlight the joint and make it move
document.querySelectorAll('.ot-joint').forEach(b => b.addEventListener('click', () => {
    const j = +b.dataset.joint;
    stopAnim(); tweenData = null;
    setHighlight(j);
    $('#ot-lab').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    state.anim = { type: 'wiggle', joint: j, t0: performance.now() + 500, from: state.q.slice() };
    animLabels();
}));

/* ---------------------------------------------------------
   Hover tooltip / click on the 3D model
   --------------------------------------------------------- */
const ray = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tooltip = $('#ot-tooltip');
let downAt = null;
function pick(ev) {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hits = ray.intersectObjects([...pickable.filter(m => m.visible), shell], false);
    return hits.length ? hits[0].object : null;
}
renderer.domElement.addEventListener('pointermove', ev => {
    if (ev.buttons) { tooltip.hidden = true; return; }
    const o = pick(ev);
    if (!o) { tooltip.hidden = true; renderer.domElement.style.cursor = ''; return; }
    const r = stage.getBoundingClientRect();
    tooltip.textContent = o.userData.rcm ? tr(TXT.rcm) : o === shell ? tr(TXT.housing) : tr(TXT.tips[o.userData.joint]);
    tooltip.style.left = Math.min(ev.clientX - r.left + 14, r.width - 250) + 'px';
    tooltip.style.top = (ev.clientY - r.top + 14) + 'px';
    tooltip.hidden = false;
    renderer.domElement.style.cursor = o.userData.joint !== undefined ? 'pointer' : '';
});
renderer.domElement.addEventListener('pointerleave', () => { tooltip.hidden = true; });
renderer.domElement.addEventListener('pointerdown', ev => { downAt = [ev.clientX, ev.clientY]; });
renderer.domElement.addEventListener('pointerup', ev => {
    if (!downAt || Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]) > 4) return;
    const o = pick(ev);
    if (o && o.userData.joint !== undefined) {
        setHighlight(o.userData.joint);
        document.querySelector('.ot-tab[data-tab="joints"]').click();
    }
});

/* ---------------------------------------------------------
   Render loop
   --------------------------------------------------------- */
function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host);
let visible = true;
new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { threshold: 0 }).observe(stage);

const tmp = new THREE.Vector3();
function placeLabels() {
    if (labelLayer.classList.contains('off')) return;
    const w = host.clientWidth, h = host.clientHeight;
    root.updateMatrixWorld();
    labels.forEach(l => {
        tmp.copy(l.pos).applyMatrix4(root.matrixWorld).project(camera);
        const on = tmp.z < 1 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1;
        l.el.style.display = on ? '' : 'none';
        l.el.style.left = ((tmp.x + 1) / 2 * w) + 'px';
        l.el.style.top = ((1 - tmp.y) / 2 * h) + 'px';
    });
    labels[0].el.style.display = housing.visible ? labels[0].el.style.display : 'none';
}

function measureSpeed(now) {
    const dt = (now - state.lastT) / 1000;
    if (state.lastQ && dt > 0) {
        const v = Math.hypot(...[2, 3, 4].map(j => (state.q[j] - state.lastQ[j]) / dt));
        state.wristSpeed = state.wristSpeed * 0.75 + v * 0.25;
        if (state.wristSpeed < 1e-3) state.wristSpeed = 0;
    }
    state.lastQ = state.q.slice();
    state.lastT = now;
}

function loop(now) {
    requestAnimationFrame(loop);
    stepTween(now);
    stepAnim(now);
    measureSpeed(now);
    if (!visible) return;
    $('#hud-rate').textContent = fmt(state.wristSpeed, 2) + ' rad/s';
    if (state.anim && state.anim.type === 'cross') updateHud();
    controls.update();
    renderer.render(scene, camera);
    placeLabels();
}

/* ---------------------------------------------------------
   Teleoperation pad
   --------------------------------------------------------- */
const pad = $('#ot-pad');
const pctx = pad.getContext('2d');
let padMap = null;
const tele = { psi: 0, q6: 5 };
function buildPadMap() {
    const W = pad.width, R = W / 2 - 6, al = state.alpha, maxT = 2 * al;
    const img = pctx.createImageData(W, W);
    const ics = [];
    for (let k = 0; k <= 200; k++) {
        const th = maxT * k / 200;
        ics.push(K.invCond(tiltToQ4(th, al), al));
    }
    const icMax = Math.max(...ics);
    const blue = hexRgb(css('--ot-blue') || '#257de0'), red = hexRgb(css('--ot-red') || '#d93a3b');
    const surf = hexRgb(css('--surface') || '#f3f4f6');
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
        const dx = x - W / 2, dy = y - W / 2, r = Math.hypot(dx, dy);
        const i = (y * W + x) * 4;
        if (r > R) { img.data[i + 3] = 0; continue; }
        const ic = ics[Math.min(200, Math.round(r / R * 200))];
        const t = Math.min(1, ic / icMax);
        let c;
        if (ic < 0.1) { const s = 0.35 + 0.65 * (1 - ic / 0.1); c = mix(surf, red, s); }
        else c = mix(surf, blue, 0.15 + 0.75 * t);
        img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = 255;
    }
    padMap = img;
}
function hexRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function drawPad() {
    if (pad.closest('[hidden]')) return;
    if (!padMap) buildPadMap();
    const W = pad.width, R = W / 2 - 6, al = state.alpha;
    pctx.putImageData(padMap, 0, 0);
    pctx.save();
    pctx.translate(W / 2, W / 2);
    pctx.strokeStyle = css('--muted'); pctx.globalAlpha = 0.6; pctx.lineWidth = 1.5;
    pctx.font = '600 20px Poppins, sans-serif'; pctx.fillStyle = css('--text');
    [20, 40, 60, 80].forEach(t => {
        if (t * D > 2 * al - 6 * D) return;
        const r = t * D / (2 * al) * R;
        pctx.beginPath(); pctx.arc(0, 0, r, 0, 2 * Math.PI); pctx.stroke();
        pctx.fillText(`${t}°`, r * 0.71 + 4, -r * 0.71 - 4);
    });
    pctx.globalAlpha = 1;
    pctx.beginPath(); pctx.arc(0, 0, R, 0, 2 * Math.PI); pctx.lineWidth = 2; pctx.stroke();
    // x / y axes of the world frame (y up on the pad = yw)
    pctx.fillText('x', R - 22, -8); pctx.fillText('y', 8, -R + 26);
    // current probe direction
    const T6 = K.frames(state.q, al)[5];
    const u = [T6[0][2], T6[1][2], T6[2][2]];
    const th = Math.acos(Math.max(-1, Math.min(1, -u[2])));
    const phi = Math.atan2(-u[1], -u[0]);
    const r = th / (2 * al) * R;
    const px = r * Math.cos(phi), py = -r * Math.sin(phi);
    pctx.beginPath(); pctx.moveTo(0, 0); pctx.lineTo(px, py); pctx.strokeStyle = css('--heading'); pctx.lineWidth = 2; pctx.stroke();
    pctx.beginPath(); pctx.arc(px, py, 13, 0, 2 * Math.PI);
    pctx.fillStyle = css('--heading'); pctx.fill();
    pctx.lineWidth = 3; pctx.strokeStyle = css('--surface'); pctx.stroke();
    pctx.restore();
}
function padEvent(ev) {
    const r = pad.getBoundingClientRect();
    const W = r.width, R = W / 2 * (pad.width / 2 - 6) / (pad.width / 2);
    let dx = ev.clientX - r.left - W / 2, dy = -(ev.clientY - r.top - W / 2);
    let rr = Math.hypot(dx, dy);
    if (rr > R) { dx *= R / rr; dy *= R / rr; rr = R; }
    const th = Math.min(rr / R, 0.999) * 2 * state.alpha;
    const phi = Math.atan2(dy, dx);
    stopAnim(); tweenData = null;
    state.q = solveDirection(th, phi, tele.psi, state.q[0], state.q[1], tele.q6, state.q);
    update();
}
let padDrag = false;
pad.addEventListener('pointerdown', ev => { padDrag = true; pad.setPointerCapture(ev.pointerId); padEvent(ev); });
pad.addEventListener('pointermove', ev => { if (padDrag) padEvent(ev); });
pad.addEventListener('pointerup', () => { padDrag = false; });
$('#tele-spin').addEventListener('input', e => {
    tele.psi = +e.target.value * D;
    $('#tele-spin-v').textContent = e.target.value + '°';
    const T6 = K.frames(state.q, state.alpha)[5];
    const u = [T6[0][2], T6[1][2], T6[2][2]];
    const th = Math.acos(Math.max(-1, Math.min(1, -u[2]))), phi = Math.atan2(-u[1], -u[0]);
    stopAnim();
    state.q = solveDirection(th, phi, tele.psi, state.q[0], state.q[1], tele.q6, state.q);
    update();
});
$('#tele-push').addEventListener('input', e => {
    tele.q6 = +e.target.value;
    $('#tele-push-v').textContent = fmt(tele.q6, 1) + ' mm';
    stopAnim();
    state.q[5] = tele.q6;
    update();
});

/* ---------------------------------------------------------
   Charts (canvas): one helper for axes, lines and hover
   --------------------------------------------------------- */
function setupCanvas(cv) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ratio = cv.height / cv.width;
    if (!cv.dataset.ratio) cv.dataset.ratio = ratio;
    const w = cv.clientWidth || cv.parentElement.clientWidth;
    const h = Math.round(w * +cv.dataset.ratio);
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    return { g, w, h };
}
function chart(cv, o) {
    const { g, w, h } = setupCanvas(cv);
    const pad = { l: 54, r: o.padR || 18, t: 16, b: 44 };
    const X = v => pad.l + (v - o.x[0]) / (o.x[1] - o.x[0]) * (w - pad.l - pad.r);
    const Y = v => h - pad.b - (v - o.y[0]) / (o.y[1] - o.y[0]) * (h - pad.t - pad.b);
    const text = css('--text'), muted = css('--muted'), border = css('--border');
    g.font = '12px Poppins, sans-serif';
    g.lineWidth = 1;
    // grid + ticks
    g.strokeStyle = border; g.fillStyle = muted;
    o.yt.forEach(v => {
        g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(w - pad.r, Y(v)); g.stroke();
        g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(fmt(v, o.yd ?? 1), pad.l - 8, Y(v));
    });
    o.xt.forEach(v => {
        g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(fmt(v, 0), X(v), h - pad.b + 8);
    });
    if (o.zero) { g.strokeStyle = muted; g.beginPath(); g.moveTo(pad.l, Y(0)); g.lineTo(w - pad.r, Y(0)); g.stroke(); }
    g.fillStyle = muted; g.textAlign = 'center'; g.textBaseline = 'bottom';
    g.fillText(o.xl, pad.l + (w - pad.l - pad.r) / 2, h - 4);
    g.save(); g.translate(13, pad.t + (h - pad.t - pad.b) / 2); g.rotate(-Math.PI / 2); g.textBaseline = 'middle'; g.fillText(o.yl, 0, 0); g.restore();
    // clip the plot area
    g.save();
    g.beginPath(); g.rect(pad.l, pad.t - 2, w - pad.l - pad.r, h - pad.t - pad.b + 4); g.clip();
    (o.hlines || []).forEach(l => {
        g.strokeStyle = l.color; g.setLineDash([5, 4]); g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(pad.l, Y(l.y)); g.lineTo(w - pad.r, Y(l.y)); g.stroke(); g.setLineDash([]);
    });
    o.series.forEach(s => {
        g.strokeStyle = s.color; g.lineWidth = 2; g.lineJoin = 'round';
        if (s.dash) g.setLineDash([6, 4]);
        g.beginPath();
        s.pts.forEach(([x, y], i) => { const py = Y(Math.max(o.y[0] - 1, Math.min(o.y[1] + 1, y))); i ? g.lineTo(X(x), py) : g.moveTo(X(x), py); });
        g.stroke(); g.setLineDash([]);
    });
    (o.vlines || []).forEach(l => {
        g.strokeStyle = l.color; g.lineWidth = 1.5; g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(X(l.x), pad.t); g.lineTo(X(l.x), h - pad.b); g.stroke(); g.setLineDash([]);
    });
    (o.dots || []).forEach(d => {
        g.beginPath(); g.arc(X(d.x), Y(d.y), d.r || 5, 0, 2 * Math.PI);
        g.fillStyle = d.color; g.fill(); g.lineWidth = 2; g.strokeStyle = css('--surface'); g.stroke();
    });
    g.restore();
    // labels in text ink
    (o.labels || []).forEach(l => {
        g.fillStyle = text; g.font = '600 12px Poppins, sans-serif'; g.textAlign = l.align || 'left'; g.textBaseline = 'middle';
        g.fillText(l.text, X(l.x) + (l.dx || 0), Y(l.y) + (l.dy || 0));
    });
    cv._chart = { X, Y, pad, w, h, o };
}
function hover(cv, tip, fn) {
    const show = ev => {
        const c = cv._chart; if (!c) return;
        const r = cv.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width * c.w;
        const x = c.o.x[0] + (px - c.pad.l) / (c.w - c.pad.l - c.pad.r) * (c.o.x[1] - c.o.x[0]);
        if (x < c.o.x[0] || x > c.o.x[1]) { tip.hidden = true; return; }
        const res = fn(x);
        if (!res) { tip.hidden = true; return; }
        tip.innerHTML = res.html;
        tip.style.left = (c.X(res.x) / c.w * r.width) + 'px';
        tip.style.top = (c.Y(res.y) / c.h * r.height) + 'px';
        tip.hidden = false;
    };
    cv.addEventListener('pointermove', show);
    cv.addEventListener('pointerleave', () => { tip.hidden = true; });
}

// det J (q4)
function drawDet() {
    const al = state.alpha, pts = [];
    for (let k = 0; k <= 360; k++) { const q4 = -180 + k; pts.push([q4, K.detFormula(q4 * D, al)]); }
    const ymax = Math.max(...pts.map(p => Math.abs(p[1]))) * 1.15;
    const zeros = [-180, 0, 180];
    const c = Math.cos(al) ** 2 / Math.sin(al) ** 2;
    if (c <= 1) { const z = Math.acos(c) / D; zeros.push(z, -z); }
    const q4 = Math.atan2(Math.sin(state.q[3]), Math.cos(state.q[3])) / D;
    chart($('#plot-det'), {
        x: [-180, 180], y: [-ymax, ymax], xt: [-180, -135, -90, -45, 0, 45, 90, 135, 180],
        yt: [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3].filter(v => Math.abs(v) <= ymax), yd: 1, zero: true,
        xl: tr(TXT.detAxis), yl: 'det J',
        series: [{ pts, color: css('--ot-blue') }],
        vlines: [{ x: q4, color: css('--heading') }],
        dots: [...zeros.map(z => ({ x: z, y: 0, color: css('--ot-red') })), { x: q4, y: K.detFormula(q4 * D, al), color: css('--ot-blue'), r: 6 }],
        labels: [{ x: 0, y: 0, text: `${tr(TXT.singular)} (q₄ = 0)`, dx: 8, dy: 16 }, { x: 180, y: 0, text: '±180°', dx: -8, dy: -14, align: 'right' }]
    });
}
hover($('#plot-det'), $('#tip-det'), x => {
    const y = K.detFormula(x * D, state.alpha);
    return { x, y, html: `q₄ = ${fmt(x, 0)}° · det J = <b>${fmt(y, 4)}</b> · θ = ${fmt(K.tiltDeg(x * D, state.alpha), 1)}°` };
});

// wrist rate vs distance to the singularity
const distIn = $('#dist');
function drawRate() {
    const al = state.alpha, pts = [];
    for (let d = 0.5; d <= 90; d += 0.5) pts.push([d, K.wristRate((180 - d) * D, al)]);
    const cur = +distIn.value, rate = K.wristRate((180 - cur) * D, al), ref = K.wristRate(90 * D, al);
    chart($('#plot-rate'), {
        x: [0, 90], y: [0, 13], xt: [0, 15, 30, 45, 60, 75, 90], yt: [0, 2, 4, 6, 8, 10, 12], yd: 0,
        xl: tr(TXT.rateX), yl: tr(TXT.rateY),
        series: [{ pts, color: css('--ot-blue') }],
        vlines: [{ x: cur, color: css('--heading') }],
        dots: [{ x: cur, y: Math.min(rate, 13), color: rate > 3 ? css('--ot-red') : css('--ot-blue'), r: 6 }],
        labels: [{ x: cur, y: Math.min(rate, 12.2), text: `${fmt(rate, 2)} rad/s`, dx: 10, dy: -4 }]
    });
    $('#dist-v').textContent = fmt(cur, 1) + '°';
    $('#gauge-rate').textContent = fmt(rate, 2);
    $('#gauge-x').textContent = '×' + fmt(rate / ref, 0);
    const bar = $('#gauge-bar');
    bar.style.width = Math.min(100, rate / 12 * 100) + '%';
    bar.classList.toggle('hot', rate > 3);
}
distIn.addEventListener('input', drawRate);
hover($('#plot-rate'), $('#tip-rate'), x => {
    const y = K.wristRate((180 - x) * D, state.alpha);
    return { x, y: Math.min(y, 13), html: `180° − q₄ = ${fmt(x, 1)}° · <b>${fmt(y, 2)} rad/s</b>` };
});

// dexterity vs tilt for several alpha
const ALPHAS = [
    { a: 22.5, name: TXT.teresa, color: '--ot-aqua' },
    { a: 30, name: TXT.proto, color: '--ot-orange' },
    { a: 42.7, name: TXT.report, color: '--ot-blue' }
];
function condCurve(aDeg) {
    const al = aDeg * D, pts = [];
    for (let k = 0; k <= 360; k++) { const q4 = k * 0.5 * D; pts.push([K.tiltDeg(q4, al), K.invCond(q4, al)]); }
    return pts.sort((p, q) => p[0] - q[0]);
}
const condCache = {};
function drawCond() {
    const list = ALPHAS.slice();
    const custom = Math.abs(state.alpha / D - 42.7) > 0.05;
    if (custom) list.push({ a: +(state.alpha / D).toFixed(1), name: TXT.yours, color: '--heading', dash: true });
    const series = list.map(s => ({ pts: condCache[s.a] || (condCache[s.a] = condCurve(s.a)), color: css(s.color), dash: s.dash }));
    const ymax = Math.max(...series.flatMap(s => s.pts.map(p => p[1]))) * 1.12;
    chart($('#plot-cond'), {
        x: [0, 100], y: [0, Math.max(0.35, ymax)], xt: [0, 20, 40, 60, 80, 100], yt: [0, 0.1, 0.2, 0.3, 0.4, 0.5].filter(v => v <= Math.max(0.35, ymax)), yd: 1,
        xl: tr(TXT.condX), yl: tr(TXT.condY), padR: 24,
        series, hlines: [{ y: 0.1, color: css('--muted') }],
        labels: [{ x: 99, y: 0.1, text: tr(TXT.threshold), dy: -10, align: 'right' },
            ...list.map(s => ({ x: Math.min(2 * s.a, 99), y: 0, text: `${fmt(s.a, 1)}°`, dx: 4, dy: -12 }))]
    });
    $('#legend-cond').innerHTML = list.map(s => `<span><i style="background:${css(s.color)}"></i>α = ${fmt(s.a, 1)}° (${tr(s.name)})</span>`).join('');
}
hover($('#plot-cond'), $('#tip-cond'), x => {
    const rows = ALPHAS.map(s => {
        const p = (condCache[s.a] || []).find(q => q[0] >= x);
        return p && x <= 2 * s.a ? `α ${fmt(s.a, 1)}°: <b>${fmt(p[1], 3)}</b>` : null;
    }).filter(Boolean);
    if (!rows.length) return null;
    const p = (condCache[42.7] || []).find(q => q[0] >= x);
    return { x, y: p ? p[1] : 0.1, html: `θ = ${fmt(x, 0)}° · ${rows.join(' · ')}` };
});
function updateCondTable() {
    const list = ALPHAS.slice();
    const custom = Math.abs(state.alpha / D - 42.7) > 0.05;
    if (custom) list.push({ a: +(state.alpha / D).toFixed(1), name: TXT.yours });
    let h = `<thead><tr><th>${tr(TXT.alphaCol)}</th><th>${tr(TXT.rangeCol)}</th><th>${tr(TXT.maxCol)}</th></tr></thead><tbody>`;
    list.forEach(s => {
        const pts = condCache[s.a] || (condCache[s.a] = condCurve(s.a));
        const good = pts.filter(p => p[1] >= 0.1).map(p => p[0]);
        const range = good.length ? `${fmt(Math.min(...good), 1)}° – ${fmt(Math.max(...good), 1)}°` : '–';
        h += `<tr class="${s.a === 42.7 ? 'hl' : ''}"><td>${fmt(s.a, 1)}° (${tr(s.name)})</td><td>${range}</td><td>${fmt(Math.min(2 * s.a, 180), 1)}°</td></tr>`;
    });
    $('#cond-table').innerHTML = h + '</tbody>';
}

// network delay demo
const delayIn = $('#delay');
const gesture = t => 22 + 12 * Math.sin(1.6 * t) + 6 * Math.sin(4.1 * t + 0.6) * (0.3 + 0.7 / (1 + Math.exp(-4 * (t - 2))));
function drawDelay() {
    const d = +delayIn.value / 1000, ex = [], rb = [];
    for (let k = 0; k <= 400; k++) { const t = k / 100; ex.push([t, gesture(t)]); rb.push([t, t < d ? gesture(0) : gesture(t - d)]); }
    chart($('#ot-delay-plot'), {
        x: [0, 4], y: [0, 45], xt: [0, 1, 2, 3, 4], yt: [0, 15, 30, 45], yd: 0,
        xl: tr(TXT.time), yl: tr(TXT.tilt), padR: 110,
        series: [{ pts: ex, color: css('--ot-blue') }, { pts: rb, color: css('--ot-orange') }],
        labels: [{ x: 4, y: ex[400][1], text: tr(TXT.expert), dx: 8, dy: -8 }, { x: 4, y: rb[400][1], text: tr(TXT.robot), dx: 8, dy: 10 }]
    });
    $('#delay-v').textContent = `${delayIn.value} ms`;
}
delayIn.addEventListener('input', drawDelay);

function drawAll() { drawDet(); drawRate(); drawCond(); drawDelay(); updateCondTable(); padMap = null; drawPad(); }

/* ---------------------------------------------------------
   Language / theme / resize
   --------------------------------------------------------- */
document.addEventListener('langchange', () => { animLabels(); updateHud(); updateTables(); drawAll(); syncSliders(); });
const themeBtn = $('#theme-toggle');
if (themeBtn) themeBtn.addEventListener('click', () => setTimeout(drawAll, 30));
let rz = null;
window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(drawAll, 120); });

/* ---------------------------------------------------------
   Start
   --------------------------------------------------------- */
buildArcs();
update();
animLabels();
drawAll();
resize();
requestAnimationFrame(loop);
if (!reduceMotion) startAnim('exam');
