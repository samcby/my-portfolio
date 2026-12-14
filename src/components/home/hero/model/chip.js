import {
  BoxGeometry, CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function contactShadow(size, opacity, y) {
  const bitmap = document.createElement("canvas");
  bitmap.width = bitmap.height = 128;
  const ctx = bitmap.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#051333");
  gradient.addColorStop(0.5, "#0513339c");
  gradient.addColorStop(1, "#05133300");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const shadow = new Mesh(new PlaneGeometry(size, size), new MeshBasicMaterial({
    map: new CanvasTexture(bitmap), transparent: true, opacity, depthWrite: false,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = y;
  return shadow;
}

export function makeChip() {
  const chip = new Group();
  chip.rotation.y = -0.43;
  function layer(size, height, y, color) {
    const layer = new Mesh(
      new RoundedBoxGeometry(size, height, size, 3, Math.min(0.065, height / 3)),
      new MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.12 })
    );
    layer.position.y = y;
    chip.add(layer);
  }
  layer(4, 0.27, -0.27, "#112957");
  layer(4.025, 0.04, -0.155, "#689bf3");
  layer(3.995, 0.12, -0.085, "#2450ab");
  layer(3.48, 0.06, -0.03, "#386bdd");

  const pins = [];
  for (let i = -7; i <= 7; i++) {
    for (let edge = 0; edge < 4; edge++) {
      const pin = new BoxGeometry(0.119, 0.14, 0.36);
      pin.translate(i * 0.238, -0.336, 2.075).rotateY(edge * Math.PI / 2);
      pins.push(pin);
    }
  }
  const pinGeometry = mergeGeometries(pins);
  pins.forEach((pin) => pin.dispose());
  chip.add(new Mesh(pinGeometry, new MeshStandardMaterial({
    color: "#b1c7ed", metalness: 0.38, roughness: 0.3,
  })));

  const shadow = contactShadow(4.25, 0.82, 0.006);
  chip.add(shadow, contactShadow(7.5, 0.36, -0.49));
  const feet = new Group();
  const footShadow = contactShadow(1.22, 0.90, 0.008);
  // The GLB's webbed feet are staggered, with the left foot further forward.
  for (const [x, z, angle] of [[-0.78, 0.21, 0.65], [0.89, -0.025, -0.99]]) {
    const foot = footShadow.clone();
    foot.position.set(x, 0.008, z);
    foot.scale.set(0.68, 1.15, 1);
    foot.rotation.z = angle;
    feet.add(foot);
  }
  return { chip, shadow, feet, footMaterial: footShadow.material };
}
