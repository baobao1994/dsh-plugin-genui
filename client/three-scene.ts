import type { Scene3DMesh, Scene3DScene } from "../shared/logic/scene3d";

type ThreeModule = typeof import("three");

function geometryFor(THREE: ThreeModule, mesh: Scene3DMesh) {
  const size = mesh.size ?? 1;
  switch (mesh.shape) {
    case "box": {
      const [w, h, d] = Array.isArray(size) ? size : [size, size, size];
      return new THREE.BoxGeometry(w, h, d);
    }
    case "sphere": {
      const r = Array.isArray(size) ? size[0] : size;
      return new THREE.SphereGeometry(r, 32, 24);
    }
    case "cone": {
      const r = Array.isArray(size) ? size[0] : size;
      const h = Array.isArray(size) ? size[1] : r * 2;
      return new THREE.ConeGeometry(r, h, 32);
    }
    case "cylinder": {
      const r = Array.isArray(size) ? size[0] : size;
      const h = Array.isArray(size) ? size[1] : r * 2;
      return new THREE.CylinderGeometry(r, r, h, 32);
    }
    case "torus": {
      const r = Array.isArray(size) ? size[0] : size;
      const tube = Array.isArray(size) ? size[1] : r * 0.4;
      return new THREE.TorusGeometry(r, tube, 16, 48);
    }
  }
}

export interface Scene3DMountOptions {
  height: number;
  dark: boolean;
  /** Used for meshes that did not provide a color. */
  defaultColor: string;
  label?: string;
}

/**
 * Mount a declarative three.js scene: primitive geometry and numeric
 * transforms only. Rendering is event-driven (drag / wheel / resize), so an
 * idle scene does not hold a requestAnimationFrame loop.
 */
export async function mountScene3D(
  container: HTMLElement,
  scene: Scene3DScene,
  options: Scene3DMountOptions,
): Promise<() => void> {
  const THREE = await import("three");
  const width = Math.max(120, container.clientWidth || 480);
  const height = options.height;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: scene.background === null });
  renderer.setPixelRatio(Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2));
  renderer.setSize(width, height, false);
  if (scene.background !== null) {
    renderer.setClearColor(new THREE.Color(scene.background), 1);
  } else {
    renderer.setClearColor(0x000000, 0);
  }
  const canvas = renderer.domElement;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.style.touchAction = "none";
  canvas.style.cursor = "grab";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", options.label ?? "Interactive 3D scene");
  container.appendChild(canvas);

  const world = new THREE.Scene();
  world.add(new THREE.AmbientLight(0xffffff, scene.ambient));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 3);
  world.add(key);
  const rim = new THREE.DirectionalLight(options.dark ? 0x6ea8ff : 0x8ca7d8, 0.7);
  rim.position.set(-4, -2, -4);
  world.add(rim);

  const grid = new THREE.GridHelper(
    10,
    20,
    options.dark ? 0x566273 : 0xb8c0cc,
    options.dark ? 0x333c49 : 0xdde2e8,
  );
  const gridMaterial = grid.material as { opacity?: number; transparent?: boolean } | Array<{ opacity?: number; transparent?: boolean }>;
  for (const material of Array.isArray(gridMaterial) ? gridMaterial : [gridMaterial]) {
    material.opacity = options.dark ? 0.55 : 0.65;
    material.transparent = true;
  }
  grid.position.y = -1.4;
  world.add(grid);

  const usedMaterials: Array<{ dispose(): void }> = [];
  for (const mesh of scene.meshes) {
    const geometry = geometryFor(THREE, mesh);
    const material = new THREE.MeshStandardMaterial({
      color: mesh.color ?? options.defaultColor,
      roughness: mesh.roughness,
      metalness: mesh.metalness,
      transparent: mesh.opacity < 1,
      opacity: mesh.opacity,
    });
    const object = new THREE.Mesh(geometry, material);
    object.position.set(mesh.position[0], mesh.position[1], mesh.position[2]);
    object.rotation.set(mesh.rotation[0], mesh.rotation[1], mesh.rotation[2]);
    if (typeof mesh.scale === "number") object.scale.setScalar(mesh.scale);
    else object.scale.set(mesh.scale[0], mesh.scale[1], mesh.scale[2]);
    world.add(object);
    usedMaterials.push(geometry, material);
  }

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
  let theta = 0.8;
  let phi = 1.05;
  let radius = 6;
  let dragging = false;
  let previousX = 0;
  let previousY = 0;

  const render = () => {
    camera.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    );
    camera.lookAt(0, 0, 0);
    renderer.render(world, camera);
  };

  const onPointerDown = (event: PointerEvent) => {
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    canvas.style.cursor = "grabbing";
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Older browsers / tests that don't implement pointer capture.
    }
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!dragging) return;
    theta += (event.clientX - previousX) * 0.01;
    phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi - (event.clientY - previousY) * 0.01));
    previousX = event.clientX;
    previousY = event.clientY;
    render();
  };
  const endDrag = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = "grab";
    try {
      canvas.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may not be supported.
    }
  };
  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    radius = Math.max(2.5, Math.min(16, radius + event.deltaY * 0.005));
    render();
  };
  const reset = () => {
    theta = 0.8;
    phi = 1.05;
    radius = 6;
    render();
  };

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", reset);

  let lastWidth = width;
  const observer =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => {
          const next = Math.max(120, container.clientWidth || width);
          if (next === lastWidth) return;
          lastWidth = next;
          renderer.setSize(next, height, false);
          camera.aspect = next / height;
          camera.updateProjectionMatrix();
          render();
        })
      : null;
  observer?.observe(container);

  render();

  return () => {
    observer?.disconnect();
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", endDrag);
    canvas.removeEventListener("pointercancel", endDrag);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("dblclick", reset);
    for (const item of usedMaterials) item.dispose();
    grid.geometry.dispose();
    for (const material of Array.isArray(gridMaterial) ? gridMaterial : [gridMaterial]) {
      (material as { dispose?: () => void }).dispose?.();
    }
    renderer.dispose();
    if (canvas.parentElement === container) container.removeChild(canvas);
  };
}
