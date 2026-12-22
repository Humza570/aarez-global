"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export type GlobeDestination = {
  name: string;
  region: string;
  location: [number, number];
};
const pakistan: [number, number] = [73.0479, 33.6844];
function point([lon, lat]: [number, number], radius = 1) {
  const phi = THREE.MathUtils.degToRad(90 - lat),
    theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}
function route(from: THREE.Vector3, to: THREE.Vector3) {
  const angle = from.angleTo(to);
  return Array.from({ length: 97 }, (_, i) => {
    const t = i / 96;
    return from
      .clone()
      .multiplyScalar(Math.sin((1 - t) * angle) / Math.sin(angle))
      .add(to.clone().multiplyScalar(Math.sin(t * angle) / Math.sin(angle)))
      .multiplyScalar(1.012 + Math.sin(Math.PI * t) * (0.13 + angle * 0.08));
  });
}

function createAirplane() {
  const group = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({
    color: 0xfff5d8,
    metalness: 0.3,
    roughness: 0.28,
    emissive: 0x654314,
    emissiveIntensity: 0.35,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xd5aa55,
    metalness: 0.55,
    roughness: 0.3,
  });
  const fuselage = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.012, 0.062, 5, 12),
    white,
  );
  fuselage.rotation.x = Math.PI / 2;
  group.add(fuselage);
  const wingShape = new THREE.Shape();
  wingShape.moveTo(-0.014, 0.008);
  wingShape.lineTo(-0.065, -0.019);
  wingShape.lineTo(-0.065, -0.028);
  wingShape.lineTo(0, -0.012);
  wingShape.lineTo(0.065, -0.028);
  wingShape.lineTo(0.065, -0.019);
  wingShape.lineTo(0.014, 0.008);
  wingShape.closePath();
  const wings = new THREE.Mesh(
    new THREE.ExtrudeGeometry(wingShape, { depth: 0.005, bevelEnabled: false }),
    white,
  );
  wings.rotation.x = -Math.PI / 2;
  group.add(wings);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.004, 0.016), gold);
  tail.position.z = -0.035;
  group.add(tail);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.025, 0.018), gold);
  fin.position.set(0, 0.014, -0.036);
  group.add(fin);
  const engineGeo = new THREE.CylinderGeometry(0.008, 0.007, 0.022, 12);
  for (const x of [-0.028, 0.028]) {
    const engine = new THREE.Mesh(engineGeo, gold);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(x, -0.006, -0.006);
    group.add(engine);
  }
  return group;
}

export default function CinematicEarth({
  destinations,
  selected,
  onSelect,
  onDestinationChange,
  requestId,
}: {
  destinations: GlobeDestination[];
  selected: number;
  onSelect: (index: number) => void;
  onDestinationChange: (index: number) => void;
  requestId: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const flightLabel = useRef<HTMLDivElement>(null);
  const destinationChange = useRef(onDestinationChange);
  const request = useRef(requestId);
  useEffect(() => {
    destinationChange.current = onDestinationChange;
  }, [onDestinationChange]);
  useEffect(() => {
    request.current = requestId;
  }, [requestId]);
  const selection = useRef(selected);
  const choose = useRef(onSelect);
  useEffect(() => {
    selection.current = selected;
  }, [selected]);
  useEffect(() => {
    choose.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      element.dataset.fallback = "true";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
    const loader = new THREE.TextureLoader();
    const earthTexture = loader.load("/images/globe/earth.webp");
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    const bump = loader.load("/images/globe/bump.webp");
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 64),
      new THREE.MeshStandardMaterial({
        map: earthTexture,
        bumpMap: bump,
        bumpScale: 0.035,
        roughness: 0.77,
        metalness: 0.05,
      }),
    );
    scene.add(earth);
    scene.add(new THREE.AmbientLight(0x8caaff, 1.25));
    const sun = new THREE.DirectionalLight(0xffe9c8, 3.1);
    sun.position.set(3, 4, 5);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x529fff, 1.4);
    rim.position.set(-4, 1, -3);
    scene.add(rim);
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.035, 80, 48),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        vertexShader:
          "varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
        fragmentShader:
          "varying vec3 n;varying vec3 v;void main(){float a=pow(1.0-abs(dot(n,v)),2.3);gl_FragColor=vec4(0.14,0.48,1.0,a*0.85);}",
      }),
    );
    scene.add(atmosphere);
    const source = point(pakistan);
    const gold = new THREE.Color("#ffce77");
    const pinGeo = new THREE.SphereGeometry(0.018, 16, 12);
    const markerMaterial = new THREE.MeshBasicMaterial({ color: gold });
    const pins = destinations.map((d) => {
      const pin = new THREE.Mesh(pinGeo, markerMaterial);
      pin.position.copy(point(d.location, 1.017));
      scene.add(pin);
      return pin;
    });
    const origin = new THREE.Mesh(
      new THREE.SphereGeometry(0.027, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xfff2bf }),
    );
    origin.position.copy(source.clone().multiplyScalar(1.025));
    scene.add(origin);
    const routes = destinations.map((destination) => {
      const samples = route(source, point(destination.location));
      const curve = new THREE.CatmullRomCurve3(samples);
      const material = new THREE.MeshBasicMaterial({
        color: gold,
        transparent: true,
        opacity: 0.18,
      });
      const line = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 96, 0.004, 5, false),
        material,
      );
      scene.add(line);
      return { curve, material, line };
    });
    const airplane = createAirplane();
    scene.add(airplane);
    const flightMatrix = new THREE.Matrix4();
    let seed = 31;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const stars = new Float32Array(360 * 3);
    for (let i = 0; i < stars.length; i++) stars[i] = (random() - 0.5) * 13;
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(stars, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: 0x9fc6f6,
          size: 0.015,
          transparent: true,
          opacity: 0.55,
          sizeAttenuation: true,
        }),
      ),
    );
    const direction = source
      .clone()
      .add(point(destinations[0].location))
      .normalize();
    camera.position.copy(direction.clone().multiplyScalar(4.4));
    camera.lookAt(0, 0, 0);
    let active = -1;
    let target = direction.clone();
    let distance = 4.4;
    let targetDistance = 4.05;
    let visible = true;
    let frame = 0;
    let dragging = false;
    let moved = false;
    let previousX = 0,
      previousY = 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const resize = () => {
      const width = element.clientWidth,
        height = element.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const watcher = new ResizeObserver(resize);
    watcher.observe(element);
    resize();
    const down = (event: PointerEvent) => {
      dragging = true;
      moved = false;
      lastInteraction = performance.now();
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - previousX,
        dy = event.clientY - previousY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      const spherical = new THREE.Spherical().setFromVector3(target);
      spherical.theta -= dx * 0.005;
      spherical.phi = THREE.MathUtils.clamp(
        spherical.phi - dy * 0.005,
        0.15,
        Math.PI - 0.15,
      );
      target.setFromSpherical(spherical).normalize();
      previousX = event.clientX;
      previousY = event.clientY;
    };
    const up = (event: PointerEvent) => {
      dragging = false;
      lastInteraction = performance.now();
      if (moved) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        (-(event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(pins)[0];
      if (hit && hit.point.dot(camera.position) > 0)
        choose.current(pins.indexOf(hit.object as (typeof pins)[number]));
    };
    renderer.domElement.addEventListener("pointerdown", down);
    renderer.domElement.addEventListener("pointermove", move);
    renderer.domElement.addEventListener("pointerup", up);
    renderer.domElement.addEventListener("pointercancel", () => {
      dragging = false;
    });
    const start = performance.now();
    let transitionStart = start;
    let lastFrame = start;
    let lastInteraction = start;
    let flightElapsed = 0;
    let lastRequest = -1;
    let landed = false;
    const flightDuration = 8.5;
    const stopoverDuration = 2.5;
    const label = flightLabel.current;
    const draw = (time: number) => {
      frame = 0;
      if (!visible) return;
      const current =
        request.current !== lastRequest
          ? selection.current
          : !reduced &&
              !dragging &&
              landed &&
              flightElapsed >= flightDuration + stopoverDuration
            ? (active + 1) % destinations.length
            : active;
      if (current !== active || request.current !== lastRequest) {
        lastRequest = request.current;
        landed = false;
        active = current;
        destinationChange.current(current);
        target = source
          .clone()
          .add(point(destinations[current].location))
          .normalize();
        targetDistance = 3.85;
        transitionStart = time;
        flightElapsed = 0;
        if (label)
          label.textContent =
            "Pakistan → " + destinations[current].region.split(",")[0];
        lastInteraction = time;
        routes.forEach((r, i) => {
          r.material.opacity = i === current ? 0.95 : 0.13;
        });
        pins.forEach((p, i) => p.scale.setScalar(i === current ? 1.8 : 1));
      }
      // The first animation frame timestamp can predate effect initialization.
      const dt = THREE.MathUtils.clamp((time - lastFrame) / 1000, 0, 0.05);
      lastFrame = time;
      if (!dragging) flightElapsed += dt;
      if (!landed && (reduced || flightElapsed >= flightDuration)) {
        landed = true;

        if (label)
          label.textContent =
            "Arrived · " + destinations[active].region.split(",")[0];
      }
      if (!reduced && !dragging && time - lastInteraction > 2800 && !landed) {
        target
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.075)
          .normalize();
      }
      const zoomPulse = reduced
        ? 0
        : Math.sin(Math.min(1, (time - transitionStart) / 1400) * Math.PI) *
          0.4;
      distance = THREE.MathUtils.lerp(
        distance,
        targetDistance + zoomPulse,
        reduced ? 1 : 0.06,
      );
      const cameraDir = camera.position
        .clone()
        .normalize()
        .lerp(target, reduced ? 1 : 0.055)
        .normalize();
      camera.position.copy(cameraDir.multiplyScalar(distance));
      camera.lookAt(0, 0, 0);
      const elapsed = (time - start) / 1000;
      const progress = reduced
        ? 1
        : THREE.MathUtils.clamp(flightElapsed / flightDuration, 0, 1);
      const curve = routes[active].curve;
      const position = curve.getPointAt(progress);
      const forward = curve.getTangentAt(progress).normalize();
      const up = position.clone().normalize();
      const right = new THREE.Vector3().crossVectors(up, forward).normalize();
      const normal = new THREE.Vector3()
        .crossVectors(forward, right)
        .normalize();
      flightMatrix.makeBasis(right, normal, forward);
      airplane.position.copy(position);
      airplane.quaternion.setFromRotationMatrix(flightMatrix);
      if (label) {
        const screen = position.clone().project(camera);
        const facing = position.dot(camera.position) > 1;
        label.style.visibility =
          facing && Math.abs(screen.x) < 0.98 && Math.abs(screen.y) < 0.98
            ? "visible"
            : "hidden";
        label.style.left = (screen.x + 1) * 50 + "%";
        label.style.top = (1 - screen.y) * 50 + "%";
      }
      origin.scale.setScalar(reduced ? 1 : 1 + 0.18 * Math.sin(elapsed * 3));
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    const visibility = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
      else if (!visible) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    visibility.observe(element);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      visibility.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      renderer.domElement.removeEventListener("pointermove", move);
      renderer.domElement.removeEventListener("pointerup", up);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      earthTexture.dispose();
      bump.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [destinations]);
  return (
    <div className="cinematic-earth">
      <div
        className="earth-stage"
        ref={host}
        aria-label="Interactive Earth showing illustrative routes from Pakistan to selected destinations"
      />
      <div className="flight-label" ref={flightLabel} aria-hidden="true" />
      <div className="earth-origin">
        <span /> PAKISTAN
      </div>
      <div className="earth-caption">
        <span className="earth-live" /> ILLUSTRATIVE GLOBAL ROUTES{" "}
        <span>Drag to explore · Auto rotation</span>
      </div>
    </div>
  );
}
