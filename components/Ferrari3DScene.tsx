"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SceneMode = "cruise" | "aero" | "overdrive";

interface Ferrari3DSceneProps {
  mode?: SceneMode;
}

const MODE_CONFIG: Record<
  SceneMode,
  {
    speed: number;
    fov: number;
    gridSpeed: number;
    streakSpeed: number;
    rossoIntensity: number;
    gialloIntensity: number;
    emissiveHex: number;
    pulseAmp: number;
  }
> = {
  cruise: {
    speed: 1.0,
    fov: 48,
    gridSpeed: 4.5,
    streakSpeed: 0.22,
    rossoIntensity: 48,
    gialloIntensity: 32,
    emissiveHex: 0x3b0006,
    pulseAmp: 0.06,
  },
  aero: {
    speed: 1.65,
    fov: 54,
    gridSpeed: 8.5,
    streakSpeed: 0.45,
    rossoIntensity: 62,
    gialloIntensity: 48,
    emissiveHex: 0x550009,
    pulseAmp: 0.11,
  },
  overdrive: {
    speed: 2.8,
    fov: 62,
    gridSpeed: 15.0,
    streakSpeed: 0.9,
    rossoIntensity: 95,
    gialloIntensity: 72,
    emissiveHex: 0x7a0010,
    pulseAmp: 0.16,
  },
};

/**
 * Funky high-impact Three.js Ferrari wind-tunnel centerpiece:
 * - Sculpted clearcoat Rosso Corsa helical aero knot
 * - Multi-axis Giallo Modena & Rosso gyroscope turbine rings
 * - Orbiting carbon/metallic prism shard swarm + core Scuderia crystal
 * - Dual perspective wind-tunnel grid planes (floor + subtle ceiling)
 * - Laser-like 3D airflow streak lines (speedlines)
 * - Pointer-tracked studio lighting + interactive Cruise / Aero / Overdrive modes
 */
export function Ferrari3DScene({ mode = "cruise" }: Ferrari3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SceneMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    if (fallbackRef.current) {
      fallbackRef.current.style.opacity = "0";
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.38;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06060a, 0.044);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(0, 1.1, 10.6);

    // Dynamic Maranello cyber-studio lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(6, 10, 9);
    scene.add(keyLight);

    const rossoLight = new THREE.PointLight(0xff1e32, 48, 36, 1.5);
    rossoLight.position.set(-4, 2.5, 6);
    scene.add(rossoLight);

    const gialloLight = new THREE.PointLight(0xf5c518, 32, 32, 1.6);
    gialloLight.position.set(6, 3.2, 1.5);
    scene.add(gialloLight);

    const electricRim = new THREE.DirectionalLight(0x70a5ff, 1.15);
    electricRim.position.set(0, -3, -12);
    scene.add(electricRim);

    // Main sculptural rig
    const rig = new THREE.Group();
    const isDesktop = width >= 1024;
    rig.position.set(isDesktop ? 2.65 : 0, isDesktop ? 0.35 : 0.75, -0.4);
    scene.add(rig);

    // 1. Primary glossy Rosso Corsa clearcoat twisted aero sculpture
    const knotGeo = new THREE.TorusKnotGeometry(2.2, 0.38, 200, 28, 3, 4);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xe60012,
      metalness: 0.86,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: 0x3b0006,
      emissiveIntensity: 0.65,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knotMesh);

    // 2. Iridescent outer wireframe speed cage
    const cageGeo = new THREE.TorusKnotGeometry(2.58, 0.58, 96, 10, 3, 4);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xf5c518,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rig.add(cageMesh);

    // 3. Outer geodesic cyber-halo shell
    const geoHalo = new THREE.IcosahedronGeometry(3.85, 1);
    const geoHaloEdges = new THREE.EdgesGeometry(geoHalo);
    const geoHaloMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
    });
    const geoHaloLines = new THREE.LineSegments(geoHaloEdges, geoHaloMat);
    rig.add(geoHaloLines);

    // 4. Dual counter-rotating turbine rings
    const ringGeoA = new THREE.TorusGeometry(3.95, 0.045, 14, 140);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      emissive: 0xf5c518,
      emissiveIntensity: 1.1,
      metalness: 0.9,
      roughness: 0.15,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.42;
    rig.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(4.65, 0.03, 12, 140);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0xff2238,
      transparent: true,
      opacity: 0.72,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.28;
    ringB.rotation.z = Math.PI * 0.18;
    rig.add(ringB);

    const ringGeoC = new THREE.TorusGeometry(3.25, 0.02, 10, 120);
    const ringMatC = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.y = Math.PI * 0.35;
    rig.add(ringC);

    // 5. Central floating carbon crystal core
    const coreGeo = new THREE.OctahedronGeometry(0.88, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x101016,
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      emissive: 0xff1122,
      emissiveIntensity: 0.28,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdgesMat = new THREE.LineBasicMaterial({
      color: 0xf5c518,
      transparent: true,
      opacity: 0.95,
    });
    coreMesh.add(new THREE.LineSegments(coreEdgesGeo, coreEdgesMat));

    // 6. Orbiting 3D shard swarm (funky floating metallic prisms)
    const shardGroup = new THREE.Group();
    const shardGeo = new THREE.OctahedronGeometry(0.18, 0);
    const shardMatRosso = new THREE.MeshStandardMaterial({
      color: 0xef1a2d,
      emissive: 0x800010,
      emissiveIntensity: 0.6,
      metalness: 0.85,
      roughness: 0.18,
    });
    const shardMatGiallo = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      emissive: 0x664e00,
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.15,
    });
    const shardMatChrome = new THREE.MeshStandardMaterial({
      color: 0xf4f4f7,
      metalness: 0.95,
      roughness: 0.1,
    });

    const shardData: {
      mesh: THREE.Mesh;
      radius: number;
      angle: number;
      speed: number;
      yAmp: number;
      yOffset: number;
      tilt: number;
    }[] = [];

    for (let i = 0; i < 28; i++) {
      const mat =
        i % 3 === 0
          ? shardMatGiallo
          : i % 3 === 1
          ? shardMatRosso
          : shardMatChrome;
      const mesh = new THREE.Mesh(shardGeo, mat);
      const scale = 0.65 + (i % 5) * 0.28;
      mesh.scale.set(scale * 0.8, scale * 1.4, scale * 0.8);
      const radius = 3.1 + (i % 7) * 0.42;
      const angle = (i / 28) * Math.PI * 2;
      const speed = 0.3 + (i % 4) * 0.14;
      const yAmp = 0.45 + (i % 3) * 0.32;
      const yOffset = ((i % 9) - 4) * 0.36;
      const tilt = (i % 6) * 0.35;
      shardGroup.add(mesh);
      shardData.push({ mesh, radius, angle, speed, yAmp, yOffset, tilt });
    }
    rig.add(shardGroup);

    // 7. Dual perspective wind-tunnel grids (floor + subtle overhead arch)
    const floorGrid = new THREE.GridHelper(72, 48, 0xff1e32, 0x242430);
    floorGrid.position.set(0, -3.45, -8);
    const floorMats = Array.isArray(floorGrid.material)
      ? floorGrid.material
      : [floorGrid.material];
    floorMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.52;
    });
    scene.add(floorGrid);

    const ceilGrid = new THREE.GridHelper(72, 32, 0xf5c518, 0x1e1e28);
    ceilGrid.position.set(0, 6.2, -10);
    const ceilMats = Array.isArray(ceilGrid.material)
      ? ceilGrid.material
      : [ceilGrid.material];
    ceilMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.18;
    });
    scene.add(ceilGrid);

    // 8. Laser wind-tunnel airflow streaks (LineSegments)
    const streakCount = 120;
    const streakPositions = new Float32Array(streakCount * 6);
    const streakColors = new Float32Array(streakCount * 6);
    const streakLengths = new Float32Array(streakCount);

    const cRosso = new THREE.Color(0xff2238);
    const cGiallo = new THREE.Color(0xf5c518);
    const cWhite = new THREE.Color(0xdbe8ff);

    for (let i = 0; i < streakCount; i++) {
      const x = (Math.random() - 0.5) * 30;
      const y = (Math.random() - 0.5) * 12 + 0.6;
      const z = (Math.random() - 0.5) * 40 - 6;
      const len = 1.2 + Math.random() * 2.8;
      streakLengths[i] = len;

      const idx = i * 6;
      streakPositions[idx] = x;
      streakPositions[idx + 1] = y;
      streakPositions[idx + 2] = z;
      streakPositions[idx + 3] = x;
      streakPositions[idx + 4] = y;
      streakPositions[idx + 5] = z + len;

      const pick = Math.random();
      const col = pick > 0.62 ? cRosso : pick > 0.35 ? cGiallo : cWhite;
      streakColors[idx] = col.r * 0.25;
      streakColors[idx + 1] = col.g * 0.25;
      streakColors[idx + 2] = col.b * 0.25;
      streakColors[idx + 3] = col.r;
      streakColors[idx + 4] = col.g;
      streakColors[idx + 5] = col.b;
    }

    const streaksGeo = new THREE.BufferGeometry();
    streaksGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(streakPositions, 3)
    );
    streaksGeo.setAttribute("color", new THREE.BufferAttribute(streakColors, 3));
    const streaksMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const streaks = new THREE.LineSegments(streaksGeo, streaksMat);
    scene.add(streaks);

    // Interactive state
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let currentSpeed = 1.0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      scrollFactor = Math.min(window.scrollY / maxScroll, 1.5);
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const desktop = w >= 1024;
      rig.position.x = desktop ? 2.65 : 0;
      rig.position.y = desktop ? 0.35 : 0.75;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    let animationId = 0;

    const disposeAll = () => {
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      geoHalo.dispose();
      geoHaloEdges.dispose();
      geoHaloMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      ringGeoC.dispose();
      ringMatC.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreEdgesGeo.dispose();
      coreEdgesMat.dispose();
      shardGeo.dispose();
      shardMatRosso.dispose();
      shardMatGiallo.dispose();
      shardMatChrome.dispose();
      floorGrid.geometry.dispose();
      floorMats.forEach((m) => m.dispose());
      ceilGrid.geometry.dispose();
      ceilMats.forEach((m) => m.dispose());
      streaksGeo.dispose();
      streaksMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };

    if (prefersReduced) {
      rig.rotation.set(0.24, -0.45, 0.1);
      shardData.forEach((s) => {
        s.mesh.position.set(
          Math.cos(s.angle) * s.radius,
          s.yOffset,
          Math.sin(s.angle) * s.radius
        );
      });
      renderer.render(scene, camera);
      return disposeAll;
    }

    let simTime = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      animationId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const cfg = MODE_CONFIG[modeRef.current];
      currentSpeed += (cfg.speed - currentSpeed) * 0.08;
      simTime += dt * currentSpeed;

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      // Dynamic camera FOV kick on mode switch
      camera.fov += (cfg.fov + scrollFactor * 6 - camera.fov) * 0.08;
      camera.updateProjectionMatrix();

      // Dynamic studio lights track pointer & mode
      rossoLight.intensity += (cfg.rossoIntensity - rossoLight.intensity) * 0.08;
      gialloLight.intensity +=
        (cfg.gialloIntensity - gialloLight.intensity) * 0.08;
      rossoLight.position.x = -3 + pointerX * 5;
      rossoLight.position.y = 2.5 + pointerY * 3;
      gialloLight.position.x = 5 - pointerX * 4;
      knotMat.emissive.lerp(new THREE.Color(cfg.emissiveHex), 0.08);

      // Sculpture heartbeat pulse + spin
      const pulse = 1 + Math.sin(simTime * 2.8) * cfg.pulseAmp;
      knotMesh.scale.setScalar(pulse);
      knotMesh.rotation.x = simTime * 0.34 + scrollFactor * 0.85;
      knotMesh.rotation.y = simTime * 0.48 + pointerX * 0.5;
      cageMesh.rotation.copy(knotMesh.rotation);
      cageMesh.rotation.z = -simTime * 0.22;
      cageMesh.scale.setScalar(1 + Math.cos(simTime * 2.2) * (cfg.pulseAmp * 0.8));

      geoHaloLines.rotation.x = -simTime * 0.14;
      geoHaloLines.rotation.y = simTime * 0.19;

      ringA.rotation.z = simTime * 0.65;
      ringA.rotation.x = Math.PI * 0.42 + Math.sin(simTime * 0.9) * 0.15;
      ringB.rotation.y = -simTime * 0.52;
      ringB.rotation.x = -Math.PI * 0.28 + pointerY * 0.3;
      ringC.rotation.z = -simTime * 0.78;
      ringC.rotation.x = simTime * 0.35;

      coreMesh.rotation.x = -simTime * 0.9;
      coreMesh.rotation.y = simTime * 1.15;

      // Orbiting shard swarm
      for (let i = 0; i < shardData.length; i++) {
        const s = shardData[i];
        const a = s.angle + simTime * s.speed;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          s.yOffset + Math.sin(simTime * 1.6 + s.tilt) * s.yAmp,
          Math.sin(a) * s.radius
        );
        s.mesh.rotation.x = simTime * 1.2 + s.tilt;
        s.mesh.rotation.y = simTime * 1.6;
      }

      // Smooth levitation + aggressive pointer banking
      const baseX = window.innerWidth >= 1024 ? 2.65 : 0;
      const baseY = window.innerWidth >= 1024 ? 0.35 : 0.75;
      rig.position.x = baseX + pointerX * 0.45;
      rig.position.y = baseY + Math.sin(simTime * 1.15) * 0.24;
      rig.rotation.y = pointerX * 0.4 + scrollFactor * 0.32;
      rig.rotation.x = -pointerY * 0.25;

      camera.position.x = pointerX * 1.15;
      camera.position.y = 1.1 + pointerY * 0.55 + scrollFactor * 0.8;
      camera.position.z = 10.6 - scrollFactor * 1.8;
      camera.lookAt(window.innerWidth >= 1024 ? 1.25 : 0, 0.25, -0.5);

      // Dual wind-tunnel grids rushing toward viewer
      const gridMove = (simTime * cfg.gridSpeed) % 3.0;
      floorGrid.position.z = -8 + gridMove;
      ceilGrid.position.z = -10 + gridMove;

      // Laser airflow streaks
      const posAttr = streaksGeo.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const speedZ = cfg.streakSpeed + scrollFactor * 0.16;
      for (let i = 0; i < streakCount; i++) {
        const idx = i * 6;
        posAttr.array[idx + 2] += speedZ;
        posAttr.array[idx + 5] += speedZ;
        if (posAttr.array[idx + 2] > 16) {
          const z = -26 - Math.random() * 8;
          const x = (Math.random() - 0.5) * 30;
          const y = (Math.random() - 0.5) * 12 + 0.6;
          posAttr.array[idx] = x;
          posAttr.array[idx + 1] = y;
          posAttr.array[idx + 2] = z;
          posAttr.array[idx + 3] = x;
          posAttr.array[idx + 4] = y;
          posAttr.array[idx + 5] = z + streakLengths[i];
        }
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
    };

    animationId = window.requestAnimationFrame(animate);

    return disposeAll;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Pure CSS 3D wind-tunnel fallback / first-paint backdrop */}
      <div
        ref={fallbackRef}
        className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500"
      >
        <div className="ferrari-grid-floor absolute -bottom-24 left-1/2 h-[380px] w-[180%] -translate-x-1/2 [transform:perspective(600px)_rotateX(72deg)] opacity-45" />
        <div className="absolute right-[12%] top-[18%] h-[420px] w-[420px] rounded-full bg-rosso/25 blur-[110px]" />
      </div>
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}
