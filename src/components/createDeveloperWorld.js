import * as T from "three";
import { wavePose } from "./data/wavePose";

// Original procedural character and motion field. No downloaded models.
export function createDeveloperWorld(host, onFailure) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.className = "developer-world-canvas";
  host.appendChild(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 2.25, 9.3);
  camera.lookAt(0, 1.2, 0);
  scene.add(new T.HemisphereLight(0xf0faff, 0x7197bf, 2.5));
  const sun = new T.DirectionalLight(0xfff4dd, 4);
  sun.position.set(-3, 7, 5);
  scene.add(sun);
  const rim = new T.DirectionalLight(0x92caff, 3);
  rim.position.set(4, 3, -3);
  scene.add(rim);
  const materials = new Map(),
    geometries = new Set(),
    sphere = new T.SphereGeometry(1, 32, 24);
  geometries.add(sphere);
  function mat(color) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({ color, roughness: 0.65 }),
      );
    return materials.get(color);
  }
  function mesh(g, c, p = scene) {
    geometries.add(g);
    const m = new T.Mesh(g, mat(c));
    p.add(m);
    return m;
  }
  function ball(p, c, pos, size) {
    const m = mesh(sphere, c, p);
    m.position.set(...pos);
    m.scale.set(...size);
    return m;
  }
  function limb(p, c, start, end, r) {
    const a = new T.Vector3(...start),
      b = new T.Vector3(...end),
      m = mesh(new T.CapsuleGeometry(r, a.distanceTo(b), 6, 14), c, p);
    m.position.copy(a.clone().add(b).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      b.sub(a).normalize(),
    );
    return m;
  }
  function box(p, c, size, pos, r = 0.06) {
    const [w, h, d] = size,
      s = new T.Shape();
    r = Math.min(r, w / 3, h / 3);
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const g = new T.ExtrudeGeometry(s, {
      depth: d,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      curveSegments: 6,
    });
    g.translate(0, 0, -d / 2);
    const m = mesh(g, c, p);
    m.position.set(...pos);
    return m;
  }
  const world = new T.Group();
  scene.add(world);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const ctx = shadowCanvas.getContext("2d"),
    gradient = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
  gradient.addColorStop(0, "rgba(48,91,145,.25)");
  gradient.addColorStop(1, "rgba(48,91,145,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const shadowTexture = new T.CanvasTexture(shadowCanvas),
    shadowMaterial = new T.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });
  const shadow = new T.Mesh(new T.PlaneGeometry(4, 2.2), shadowMaterial);
  geometries.add(shadow.geometry);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -0.72, 0.1);
  world.add(shadow);
  const character = new T.Group();
  world.add(character);
  character.rotation.y = -0.16;
  const seat = mesh(
    new T.CylinderGeometry(1.05, 0.98, 0.22, 64),
    "#f7fbff",
    character,
  );
  seat.position.y = 0.05;
  const edge = mesh(
    new T.TorusGeometry(1.01, 0.035, 10, 64),
    "#9bbfea",
    character,
  );
  edge.rotation.x = Math.PI / 2;
  edge.position.y = 0.03;
  limb(character, "#243750", [-0.28, 0.48, 0.05], [-0.54, 0.3, 0.67], 0.22);
  limb(character, "#243750", [0.28, 0.48, 0.05], [0.55, 0.28, 0.65], 0.22);
  limb(character, "#2e425c", [-0.54, 0.29, 0.65], [-0.52, -0.23, 0.73], 0.16);
  limb(character, "#2e425c", [0.55, 0.27, 0.65], [0.6, -0.23, 0.67], 0.16);
  for (const [x, z] of [
    [-0.52, 0.84],
    [0.61, 0.78],
  ]) {
    ball(character, "#f8fbff", [x, -0.35, z], [0.22, 0.15, 0.36]);
    ball(character, "#7397cd", [x, -0.45, z], [0.22, 0.04, 0.34]);
  }
  const torso = ball(character, "#346ee9", [0, 0.96, 0], [0.49, 0.61, 0.35]);
  ball(character, "#234fad", [0, 1.4, -0.13], [0.39, 0.3, 0.29]);
  ball(character, "#f0bd95", [0, 1.57, 0.02], [0.16, 0.22, 0.16]);
  for (const x of [-0.12, 0.12])
    limb(character, "#c9dcff", [x, 1.44, 0.32], [x, 1.14, 0.35], 0.018);
  box(character, "#2861d3", [0.42, 0.16, 0.025], [0, 0.75, 0.34], 0.07);
  limb(character, "#346ee9", [-0.44, 1.2, 0], [-0.63, 0.79, 0.28], 0.17);
  limb(character, "#477cf0", [-0.63, 0.79, 0.28], [-0.33, 0.7, 0.59], 0.14);
  const hand = ball(
    character,
    "#f0bd95",
    [-0.32, 0.73, 0.64],
    [0.14, 0.09, 0.13],
  );
  const shoulder = new T.Vector3(0.43, 1.2, 0);
  const upperArm = limb(
    character,
    "#346ee9",
    [0.43, 1.2, 0],
    [0.65, 0.82, 0.2],
    0.16,
  );
  const forearm = limb(
    character,
    "#477cf0",
    [0.65, 0.82, 0.2],
    [0.34, 0.75, 0.61],
    0.135,
  );
  const elbowJoint = ball(
    character,
    "#477cf0",
    [0.65, 0.82, 0.2],
    [0.145, 0.145, 0.145],
  );
  const palm = new T.Group();
  character.add(palm);
  ball(palm, "#f0bd95", [0, 0.07, 0], [0.095, 0.12, 0.055]);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.044;
    const length = [0.09, 0.14, 0.15, 0.11][i];
    limb(palm, "#f0bd95", [x, 0.14, 0], [x * 1.18, 0.14 + length, 0], 0.023);
  }
  limb(palm, "#efb58d", [-0.075, 0.04, 0], [-0.145, 0.12, 0.012], 0.035);
  const upAxis = new T.Vector3(0, 1, 0),
    elbowVector = new T.Vector3(),
    wristVector = new T.Vector3(),
    direction = new T.Vector3();
  const upperLength = Math.hypot(0.22, -0.38, 0.2),
    foreLength = Math.hypot(-0.31, -0.07, 0.41);
  function poseArm(pose) {
    elbowVector.set(...pose.elbow);
    wristVector.set(...pose.wrist);
    upperArm.position.copy(shoulder).add(elbowVector).multiplyScalar(0.5);
    direction.copy(elbowVector).sub(shoulder);
    upperArm.scale.y = direction.length() / upperLength;
    upperArm.quaternion.setFromUnitVectors(upAxis, direction.normalize());
    forearm.position.copy(elbowVector).add(wristVector).multiplyScalar(0.5);
    direction.copy(wristVector).sub(elbowVector);
    forearm.scale.y = direction.length() / foreLength;
    forearm.quaternion.setFromUnitVectors(upAxis, direction.normalize());
    elbowJoint.position.copy(elbowVector);
    palm.position.copy(wristVector);
    palm.rotation.set(pose.palmX, 0, pose.palmZ);
  }
  const head = new T.Group();
  head.position.set(0, 1.98, 0.04);
  character.add(head);
  ball(head, "#f0bd95", [0, 0, 0], [0.48, 0.54, 0.43]);
  for (const x of [-0.47, 0.47])
    ball(head, "#e4a982", [x, -0.015, -0.02], [0.1, 0.15, 0.1]);
  ball(head, "#302a29", [0, 0.28, -0.11], [0.5, 0.36, 0.4]);
  for (let i = 0; i < 7; i++) {
    const lock = ball(
      head,
      i % 2 ? "#3b302c" : "#302a29",
      [-0.34 + i * 0.1, 0.34 + Math.sin(i * 0.6) * 0.08, 0.19],
      [0.14, 0.24, 0.17],
    );
    lock.rotation.z = -0.48;
  }
  ball(head, "#302a29", [-0.44, 0.11, -0.02], [0.07, 0.23, 0.21]);
  ball(head, "#302a29", [0.44, 0.13, -0.05], [0.07, 0.2, 0.2]);
  const eyes = new T.Group();
  head.add(eyes);
  for (const x of [-0.17, 0.17]) {
    ball(eyes, "#202c3d", [x, 0.015, 0.397], [0.047, 0.062, 0.035]);
    ball(eyes, "#ffffff", [x - 0.01, 0.034, 0.423], [0.012, 0.014, 0.01]);
    const glasses = mesh(
      new T.TorusGeometry(0.135, 0.014, 8, 36),
      "#253b58",
      head,
    );
    glasses.position.set(x, 0.025, 0.433);
    glasses.scale.y = 0.85;
  }
  limb(head, "#253b58", [-0.035, 0.03, 0.435], [0.035, 0.03, 0.435], 0.012);
  ball(head, "#e6a782", [0, -0.065, 0.43], [0.065, 0.08, 0.07]);
  for (const x of [-0.29, 0.29])
    ball(head, "#e9a18f", [x, -0.105, 0.347], [0.075, 0.035, 0.018]);
  const smile = mesh(
    new T.TorusGeometry(0.095, 0.014, 6, 24, Math.PI * 0.68),
    "#9a594d",
    head,
  );
  smile.position.set(0.05, -0.19, 0.39);
  smile.rotation.z = Math.PI * 1.15;
  const laptop = new T.Group();
  laptop.position.set(0, 0.72, 0.7);
  laptop.rotation.x = -0.12;
  character.add(laptop);
  box(laptop, "#b2c7df", [1.12, 0.055, 0.72], [0, -0.07, -0.06]);
  const lid = box(laptop, "#d7e4f4", [1.12, 0.68, 0.055], [0, 0.26, 0.28]);
  lid.rotation.x = -0.12;
  for (const sign of [-1, 1]) {
    limb(
      laptop,
      "#4777bd",
      [sign * 0.13, 0.33, 0.34],
      [sign * 0.21, 0.26, 0.35],
      0.018,
    );
    limb(
      laptop,
      "#4777bd",
      [sign * 0.21, 0.26, 0.35],
      [sign * 0.13, 0.19, 0.36],
      0.018,
    );
  }
  const count = 300,
    g = new T.CapsuleGeometry(0.038, 0.14, 3, 6),
    m = new T.MeshStandardMaterial({ roughness: 0.5 });
  geometries.add(g);
  materials.set("stream", m);
  const stream = new T.InstancedMesh(g, m, count);
  stream.instanceMatrix.setUsage(T.DynamicDrawUsage);
  stream.frustumCulled = false;
  world.add(stream);
  const dummy = new T.Object3D(),
    palette = ["#284f9b", "#3678ce", "#55a9db", "#78c4e3", "#addded"].map(
      (c) => new T.Color(c),
    );
  for (let i = 0; i < count; i++)
    stream.setColorAt(i, palette[Math.floor(i / 60)]);
  const orb = ball(world, "#ffc56d", [1.55, 2.65, -0.25], [0.16, 0.16, 0.16]);
  const ring = mesh(new T.TorusGeometry(0.28, 0.025, 8, 40), "#e6a74e", world);
  ring.position.copy(orb.position);
  ring.rotation.x = 0.8;
  const tile = new T.Group();
  tile.position.set(-1.75, 1.6, -0.4);
  tile.rotation.set(0.08, 0.25, -0.12);
  world.add(tile);
  box(tile, "#fbfdff", [0.8, 0.6, 0.08], [0, 0, 0], 0.1);
  for (let i = 0; i < 3; i++)
    box(
      tile,
      i === 0 ? "#3d7ddd" : "#b8d2ed",
      [i === 2 ? 0.34 : 0.52, 0.035, 0.01],
      [i === 1 ? 0.04 : -0.04, 0.13 - i * 0.13, 0.06],
      0.01,
    );
  const cube = box(
    world,
    "#79b9dd",
    [0.35, 0.35, 0.35],
    [1.75, 0.6, -0.2],
    0.08,
  );
  cube.rotation.set(0.25, 0.4, 0.25);
  let disposed = false,
    frame = 0,
    enabled = true,
    inView = true,
    time = 0,
    previous = 0,
    greeting = -10;
  const pointer = { x: 0, y: 0 },
    smooth = { x: 0, y: 0 };
  function draw() {
    const pose = wavePose(time - greeting);
    const wave = pose.lift;
    poseArm(pose);
    character.position.y = Math.sin(time * 1.35) * 0.07;
    character.rotation.y = -0.16 + smooth.x * 0.16;
    head.rotation.y = smooth.x * 0.23 + Math.sin(time * 0.55) * 0.045;
    head.rotation.x = -smooth.y * 0.1 + Math.sin(time * 0.8) * 0.025;
    torso.scale.y = 0.61 + Math.sin(time * 1.8) * 0.008;
    hand.position.y = 0.73 + Math.sin(time * 7) * 0.009;
    eyes.scale.y = time % 5.4 > 5.15 ? 0.12 : 1;
    orb.position.y = 2.65 + Math.sin(time * 1.3) * 0.18;
    ring.position.y = orb.position.y;
    ring.rotation.y = time * 0.5;
    cube.rotation.y = 0.4 + time * 0.25;
    cube.position.y = 0.6 + Math.sin(time * 1.2 + 2) * 0.15;
    tile.position.y = 1.6 + Math.sin(time * 0.9 + 1) * 0.12;
    tile.rotation.z = -0.12 + Math.sin(time * 0.7) * 0.06;
    for (let i = 0; i < count; i++) {
      const lane = Math.floor(i / 60),
        u = (i % 60) / 59,
        phase = u * Math.PI * 2.2 - time * 0.48 + lane * 0.24;
      dummy.position.set(
        (u - 0.5) * 7.4,
        1.3 + Math.sin(phase) * 0.64 + lane * 0.2,
        -1.35 + Math.cos(phase) * 0.25 - lane * 0.11,
      );
      dummy.rotation.set(0.2, 0, -Math.cos(phase) * 0.7);
      dummy.position.y +=
        wave > 0 ? Math.sin(u * 14 - time * 6) * wave * 0.25 : 0;
      dummy.scale.setScalar(1 + Math.sin(u * 7 + time) * 0.12);
      dummy.updateMatrix();
      stream.setMatrixAt(i, dummy.matrix);
    }
    stream.instanceMatrix.needsUpdate = true;
    world.rotation.y = smooth.x * 0.045;
    world.rotation.x = -smooth.y * 0.025;
    shadow.scale.setScalar(1 + Math.sin(time * 1.35) * 0.025);
    renderer.render(scene, camera);
  }
  function tick(now) {
    frame = 0;
    if (disposed || !enabled || !inView || document.hidden) return;
    time += previous ? Math.min((now - previous) / 1000, 0.04) : 0;
    previous = now;
    smooth.x += (pointer.x - smooth.x) * 0.045;
    smooth.y += (pointer.y - smooth.y) * 0.045;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame && enabled && inView && !document.hidden && !disposed) {
      previous = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = w < 460 ? 11 : 9.3;
    camera.updateProjectionMatrix();
    draw();
  }
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(host);
  const visibility = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    },
    { threshold: 0.05 },
  );
  visibility.observe(host);
  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }
  function move(e) {
    if (!enabled) return;
    const r = host.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }
  function leave() {
    pointer.x = 0;
    pointer.y = 0;
  }
  function lost(e) {
    e.preventDefault();
    stop();
    onFailure();
  }
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  start();
  return {
    setMotion(value) {
      enabled = value;
      host.dataset.motion = value ? "playing" : "paused";
      if (value) start();
      else stop();
    },
    wave() {
      greeting = time;
      if (!enabled) {
        poseArm(wavePose(1.2));
        renderer.render(scene, camera);
      } else start();
    },
    resetWave() {
      greeting = -10;
      if (!enabled) draw();
    },
    dispose() {
      disposed = true;
      stop();
      sizeObserver.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      shadowMaterial.dispose();
      shadowTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
