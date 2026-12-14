import {
  DirectionalLight, Group, HemisphereLight, MathUtils, OrthographicCamera, Scene, WebGLRenderer,
} from "three";
import { makeChip } from "./chip";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

function disposeMeshes(root) {
  const resources = new Set();
  root.traverse((item) => {
    if (!item.isMesh) return;
    resources.add(item.geometry);
    resources.add(item.material);
    if (item.material.map) resources.add(item.material.map);
    if (item.material.emissiveMap) resources.add(item.material.emissiveMap);
  });
  for (const resource of resources) {
    if (resource.isTexture) resource.image?.close?.();
    resource.dispose();
  }
}

export async function createScene(canvas, file, signal, onReady) {
  const { scene: naiwa } = await new GLTFLoader().parseAsync(file, "");
  if (signal.aborted) {
    disposeMeshes(naiwa);
    return null;
  }
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    disposeMeshes(naiwa);
    throw error;
  }
  const scene = new Scene();
  const camera = new OrthographicCamera(-3.65, 3.65, 3.04, -3.04, 0.1, 50);
  camera.position.set(0, 3.92, 12);
  camera.lookAt(0, 1.62, 0);

  const stage = new Group();
  const { chip, shadow, feet, footMaterial } = makeChip();
  // The original model is two units tall with its origin at the soles.
  const frog = new Group();
  naiwa.scale.setScalar(2.05);
  frog.add(naiwa);
  chip.scale.setScalar(0.9);
  frog.rotation.y = -0.06;
  feet.rotation.y = frog.rotation.y;
  stage.add(chip, feet, frog);
  scene.add(stage);
  const key = new DirectionalLight(0xfff6e6, 1.72);
  key.position.set(-4, 7, 5);
  const rim = new DirectionalLight(0xc4e4ff, 1.78);
  rim.position.set(2, 3, -4);
  scene.add(new HemisphereLight(0xeaf4ff, 0xffe5cf, 2.07), key, rim);

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let firstFrame = true;
  let visible = false;
  let frame;
  let last = 0;
  let time = 0;
  let hopStart = -2;
  let yaw = 0;
  let x = 0;
  let y = 0;
  let drag = null;
  let moved = false;

  function render(now) {
    if (!motion.matches && now - last < 1000 / 35) {
      frame = requestAnimationFrame(render);
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    time += dt;
    last = now;
    const still = motion.matches;
    const progress = (time - hopStart) / 0.7;
    const hop = !still && progress < 1 ? Math.max(0, Math.sin((progress - 0.12) * 3.8)) : 0;
    const squash = !still && progress < 1 ? Math.sin(progress * Math.PI * 3) : 0;
    const breath = still ? 0 : Math.sin(time * 2);

    stage.rotation.y = still ? yaw : MathUtils.damp(stage.rotation.y, yaw, 11, dt);
    frog.position.y = hop * 0.32;
    frog.scale.set(1 + 0.035 * squash, 1 - 0.045 * squash + 0.008 * breath, 1 + 0.035 * squash);
    shadow.material.opacity = 0.82 - hop * 0.46;
    footMaterial.opacity = 0.9 * (1 - hop);
    frog.rotation.y = still ? -0.06 : MathUtils.damp(frog.rotation.y, -0.06 + x * 0.21 + breath * 0.025, 7, dt);
    frog.rotation.x = still ? 0 : MathUtils.damp(frog.rotation.x, y * 0.04 - hop * 0.08, 7, dt);
    feet.rotation.y = frog.rotation.y;
    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      onReady();
    }
    if (!still) frame = requestAnimationFrame(render);
  }

  function resume() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(render);
  }
  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    resume();
  }
  function down(event) {
    if (!event.isPrimary || event.button !== 0) return;
    moved = false;
    drag = { start: event.clientX, angle: yaw };
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (!event.isPrimary) return;
    const bounds = canvas.getBoundingClientRect();
    if (drag) {
      const delta = event.clientX - drag.start;
      if (Math.abs(delta) > 4) moved = true;
      if (moved) {
        yaw = drag.angle + delta * 5 / bounds.width;
        if (motion.matches) resume();
      }
    } else {
      x = (event.clientX - bounds.left) * 2 / bounds.width - 1;
      y = (event.clientY - bounds.top) * 2 / bounds.height - 1;
    }
  }
  function release() {
    drag = null;
    x = y = 0;
  }
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  const sizing = new ResizeObserver(resize);
  resize();
  viewport.observe(canvas);
  sizing.observe(canvas);
  const events = [
    [canvas, "pointerdown", down], [canvas, "pointermove", move],
    [canvas, "lostpointercapture", release], [canvas, "pointerleave", release],
    [document, "visibilitychange", resume], [motion, "change", resume],
  ];
  events.forEach(([target, name, fn]) => target.addEventListener(name, fn));

  return {
    turn(direction) {
      yaw += direction * Math.PI / 6;
      resume();
    },
    hop(keyboard) {
      if (keyboard || !moved) {
        yaw = Math.round(stage.rotation.y / (2 * Math.PI)) * 2 * Math.PI;
        hopStart = time;
        resume();
      }
      moved = false;
    },
    dispose() {
      cancelAnimationFrame(frame);
      viewport.disconnect();
      sizing.disconnect();
      events.forEach(([target, name, fn]) => target.removeEventListener(name, fn));
      disposeMeshes(scene);
      renderer.dispose();
    },
  };
}
