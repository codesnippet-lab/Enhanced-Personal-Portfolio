import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type HeroCameraPreset = 'showcase' | 'orbit' | 'core';
export type HeroThemeMood = 'violet' | 'cyan' | 'obsidian';

interface HeroSceneProps {
  cameraPreset: HeroCameraPreset;
  exploded: boolean;
  themeMood: HeroThemeMood;
}

// Module-scoped scratch helpers for zero GC in animation loop
const _mat4 = new THREE.Matrix4();
const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _scale = new THREE.Vector3(1, 1, 1);

interface ParticleSeed {
  radius: number;
  angle: number;
  height: number;
  speed: number;
  scale: number;
  phase: number;
  tilt: number;
}

const MOOD_COLORS: Record<
  HeroThemeMood,
  { rim: number; fill: number; prism: number; accent: number; emissive: number }
> = {
  violet: {
    rim: 0x8b5cf6,
    fill: 0x22d3ee,
    prism: 0x6d28d9,
    accent: 0x38bdf8,
    emissive: 0x3b0764,
  },
  cyan: {
    rim: 0x06b6d4,
    fill: 0x818cf8,
    prism: 0x0891b2,
    accent: 0x67e8f9,
    emissive: 0x164e63,
  },
  obsidian: {
    rim: 0xf59e0b,
    fill: 0x64748b,
    prism: 0x334155,
    accent: 0xfbbf24,
    emissive: 0x451a03,
  },
};

export function HeroScene({ cameraPreset, exploded, themeMood }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Store interactive props in refs so state updates never tear down the WebGL context
  const stateRef = useRef({ cameraPreset, exploded, themeMood });
  stateRef.current = { cameraPreset, exploded, themeMood };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x04050b, 1);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04050b);
    scene.fog = new THREE.FogExp2(0x04050b, 0.042);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    const getCameraOffset = (w: number) => (w >= 1024 ? 1.55 : 0);
    camera.position.set(0, 0.4, 9.2);
    camera.lookAt(0, 0, 0);

    // Procedural Studio Environment reflections (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // 3-point Warm/Cool Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x88b4ff, 0x0a071a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(6, 7, 5);
    scene.add(keyLight);

    const violetRimLight = new THREE.PointLight(0x8b5cf6, 18, 28, 1.6);
    violetRimLight.position.set(-4.5, 2.5, -2.5);
    scene.add(violetRimLight);

    const cyanFillLight = new THREE.PointLight(0x22d3ee, 14, 24, 1.6);
    cyanFillLight.position.set(4.5, -2.2, 3.2);
    scene.add(cyanFillLight);

    const stageGroup = new THREE.Group();
    stageGroup.position.set(getCameraOffset(width), 0, 0);
    scene.add(stageGroup);

    const artifactGroup = new THREE.Group();
    stageGroup.add(artifactGroup);

    const disposables: Array<{ dispose: () => void }> = [envRT];

    // Part 1: Faceted dark obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(1.0, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c1024,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      sheen: 0.6,
      sheenColor: new THREE.Color(0x7c3aed),
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    artifactGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // Part 2: Outer faceted crystal prism shell
    const prismGeo = new THREE.OctahedronGeometry(1.48, 1);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0x6d28d9,
      metalness: 0.1,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 0.9,
      ior: 1.58,
      thickness: 1.2,
      attenuationColor: new THREE.Color(0x22d3ee),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    prismMesh.renderOrder = 2;
    artifactGroup.add(prismMesh);
    disposables.push(prismGeo, prismMat);

    // Part 3: Geodesic wireframe cage
    const cageSource = new THREE.IcosahedronGeometry(1.86, 1);
    const cageEdges = new THREE.EdgesGeometry(cageSource, 12);
    cageSource.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    artifactGroup.add(cageLines);
    disposables.push(cageEdges, cageMat);

    // Part 4: Primary brushed-titanium equatorial gyroscope ring
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.05, 20, 120);
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.94,
      roughness: 0.16,
      anisotropy: 0.8,
      clearcoat: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geo, titaniumMat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    artifactGroup.add(ring1);
    disposables.push(ring1Geo, titaniumMat);

    // Part 5: Secondary canted violet-anodized ring
    const ring2Geo = new THREE.TorusGeometry(2.92, 0.032, 16, 120);
    const violetMetalMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      metalness: 0.78,
      roughness: 0.26,
      emissive: 0x3b0764,
      emissiveIntensity: 0.65,
    });
    const ring2 = new THREE.Mesh(ring2Geo, violetMetalMat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    artifactGroup.add(ring2);
    disposables.push(ring2Geo, violetMetalMat);

    // Part 6: Inner precision meridian ring
    const ring3Geo = new THREE.TorusGeometry(1.94, 0.022, 14, 96);
    const cyanMetalMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.65,
      roughness: 0.22,
      emissive: 0x0e7490,
      emissiveIntensity: 0.75,
    });
    const ring3 = new THREE.Mesh(ring3Geo, cyanMetalMat);
    ring3.rotation.y = Math.PI * 0.5;
    artifactGroup.add(ring3);
    disposables.push(ring3Geo, cyanMetalMat);

    // Part 7: Polar energy spires (north & south axis anchors)
    const spireGeo = new THREE.ConeGeometry(0.14, 0.72, 6);
    const northSpire = new THREE.Mesh(spireGeo, titaniumMat);
    northSpire.position.y = 2.02;
    const southSpire = new THREE.Mesh(spireGeo, titaniumMat);
    southSpire.position.y = -2.02;
    southSpire.rotation.x = Math.PI;
    artifactGroup.add(northSpire, southSpire);
    disposables.push(spireGeo);

    // Part 8: 6 precision satellite nodes orbiting on ring2 plane
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const theta = (i / 6) * Math.PI * 2;
      const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? cyanMetalMat : titaniumMat);
      sat.position.set(Math.cos(theta) * 2.92, Math.sin(theta) * 2.92, 0);
      satGroup.add(sat);
    }
    ring2.add(satGroup);
    disposables.push(satGeo);

    // Instanced particle constellation (300 micro-shards)
    const particleCount = 300;
    const shardGeo = new THREE.OctahedronGeometry(0.032, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.35,
      metalness: 0.5,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.6,
    });
    const particleMesh = new THREE.InstancedMesh(shardGeo, shardMat, particleCount);
    particleMesh.frustumCulled = false;

    const particleSeeds: ParticleSeed[] = [];
    const shardColor = new THREE.Color();
    for (let i = 0; i < particleCount; i++) {
      const seed: ParticleSeed = {
        radius: 3.4 + Math.random() * 5.2,
        angle: Math.random() * Math.PI * 2,
        height: (Math.random() - 0.5) * 6.4,
        speed: (0.04 + Math.random() * 0.08) * (i % 2 === 0 ? 1 : -1),
        scale: 0.55 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
        tilt: Math.random() * Math.PI,
      };
      particleSeeds.push(seed);

      if (i % 5 === 0) shardColor.setHex(0x22d3ee);
      else if (i % 3 === 0) shardColor.setHex(0xa78bfa);
      else shardColor.setHex(0xcbd5e1);
      particleMesh.setColorAt(i, shardColor);
    }
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
    particleMesh.computeBoundingSphere();
    stageGroup.add(particleMesh);
    disposables.push(shardGeo, shardMat);

    // Subtle spatial architectural horizon grid below artifact
    const gridHelper = new THREE.GridHelper(32, 32, 0x3b0764, 0x161d36);
    gridHelper.position.y = -3.6;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.36;
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry, gridMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction state
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let targetDragRotY = 0;
    let targetDragRotX = 0;

    // Smooth camera & exploded-view kinematic targets
    let smoothCamX = 0;
    let smoothCamY = 0.4;
    let smoothCamZ = 9.2;
    let smoothExplode = 0;
    let appliedMood: HeroThemeMood = stateRef.current.themeMood;

    const applyMood = (mood: HeroThemeMood) => {
      const palette = MOOD_COLORS[mood];
      violetRimLight.color.setHex(palette.rim);
      cyanFillLight.color.setHex(palette.fill);
      prismMat.color.setHex(palette.prism);
      cageMat.color.setHex(palette.accent);
      violetMetalMat.color.setHex(palette.rim);
      violetMetalMat.emissive.setHex(palette.emissive);
      cyanMetalMat.color.setHex(palette.fill);
      cyanMetalMat.emissive.setHex(palette.emissive);
      coreMat.sheenColor.setHex(palette.rim);
    };
    applyMood(appliedMood);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        targetDragRotY += dx * 0.0065;
        targetDragRotX = THREE.MathUtils.clamp(targetDragRotX + dy * 0.005, -0.75, 0.75);
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      stageGroup.position.x = getCameraOffset(w);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      renderer.setSize(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
      );
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let isVisible = true;

    const updateParticles = (elapsed: number, explodeOffset: number) => {
      for (let i = 0; i < particleCount; i++) {
        const p = particleSeeds[i];
        const theta = p.angle + elapsed * p.speed;
        const bob = Math.sin(elapsed * 0.8 + p.phase) * 0.25;
        const r = p.radius + explodeOffset * 1.1;
        _vec3.set(Math.cos(theta) * r, p.height + bob, Math.sin(theta) * r);
        _euler.set(elapsed * 0.4 + p.tilt, theta, p.phase);
        _quat.setFromEuler(_euler);
        _scale.setScalar(p.scale);
        _mat4.compose(_vec3, _quat, _scale);
        particleMesh.setMatrixAt(i, _mat4);
      }
      particleMesh.instanceMatrix.needsUpdate = true;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || !isVisible) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    updateParticles(0, 0);

    const tick = () => {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const { cameraPreset: preset, exploded: isExploded, themeMood: mood } = stateRef.current;

      if (mood !== appliedMood) {
        appliedMood = mood;
        applyMood(mood);
      }

      // Smooth exploded-view layer separation
      smoothExplode = THREE.MathUtils.damp(smoothExplode, isExploded ? 1 : 0, 5.5, delta);
      prismMesh.scale.setScalar(1 + smoothExplode * 0.28);
      cageLines.scale.setScalar(1 + smoothExplode * 0.36);
      ring1.scale.setScalar(1 + smoothExplode * 0.16);
      ring2.scale.setScalar(1 + smoothExplode * 0.25);
      ring3.scale.setScalar(1 + smoothExplode * 0.12);
      northSpire.position.y = 2.02 + smoothExplode * 0.95;
      southSpire.position.y = -2.02 - smoothExplode * 0.95;

      // Smooth camera presets + pointer parallax
      let baseCamX = 0;
      let baseCamY = 0.4;
      let baseCamZ = 9.2;
      if (preset === 'orbit') {
        baseCamX = 0.9;
        baseCamY = 3.2;
        baseCamZ = 8.4;
      } else if (preset === 'core') {
        baseCamX = 0.45;
        baseCamY = 0.15;
        baseCamZ = 5.9;
      }

      dragRotY = THREE.MathUtils.damp(dragRotY, targetDragRotY, 6, delta);
      dragRotX = THREE.MathUtils.damp(dragRotX, targetDragRotX, 6, delta);

      smoothCamX = THREE.MathUtils.damp(smoothCamX, baseCamX + pointerX * 0.45, 4.5, delta);
      smoothCamY = THREE.MathUtils.damp(smoothCamY, baseCamY + pointerY * 0.28, 4.5, delta);
      smoothCamZ = THREE.MathUtils.damp(smoothCamZ, baseCamZ, 4.5, delta);

      camera.position.set(smoothCamX, smoothCamY, smoothCamZ);
      camera.lookAt(stageGroup.position.x * 0.35, 0, 0);

      artifactGroup.rotation.y = elapsed * 0.16 + dragRotY;
      artifactGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.08 + dragRotX;
      artifactGroup.position.y = Math.sin(elapsed * 0.85) * 0.12;

      coreMesh.rotation.y = -elapsed * 0.24;
      prismMesh.rotation.y = elapsed * 0.22;
      prismMesh.rotation.z = elapsed * 0.11;
      cageLines.rotation.y = -elapsed * 0.12;

      ring1.rotation.z += delta * 0.22;
      ring2.rotation.y -= delta * 0.18;
      ring3.rotation.x += delta * 0.28;

      updateParticles(elapsed, smoothExplode);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          clock.getDelta();
          frameId = requestAnimationFrame(tick);
        } else if (!nowVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#04050B] bg-cosmic-grid bg-nebula-glow"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D futuristic geometric installation"
    />
  );
}
