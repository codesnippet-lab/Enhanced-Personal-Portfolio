import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SKILLS_DATA, type SkillCategory, type SkillItem } from '../data/portfolioData';

interface SkillsOrbital3DProps {
  selectedCategory: 'All' | SkillCategory;
  selectedSkillId: string;
  onSelectSkill: (skill: SkillItem) => void;
}

// Reusable scratch math helpers (zero GC inside render loop)
const _worldPos = new THREE.Vector3();
const _projPos = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();

const RING_CONFIGS = [
  { radius: 1.45, tiltX: 0.42, tiltY: 0.15, tiltZ: 0.25, color: 0x8b5cf6 },
  { radius: 2.25, tiltX: -0.55, tiltY: 0.35, tiltZ: -0.18, color: 0x22d3ee },
  { radius: 3.05, tiltX: 0.25, tiltY: -0.45, tiltZ: 0.52, color: 0x6366f1 },
  { radius: 3.85, tiltX: -0.32, tiltY: -0.22, tiltZ: -0.42, color: 0x38bdf8 },
];

export function SkillsOrbital3D({
  selectedCategory,
  selectedSkillId,
  onSelectSkill,
}: SkillsOrbital3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({ selectedCategory, selectedSkillId, onSelectSkill });
  propsRef.current = { selectedCategory, selectedSkillId, onSelectSkill };

  useEffect(() => {
    const container = containerRef.current;
    const canvasMount = canvasMountRef.current;
    if (!container || !canvasMount) return;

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

    const width = canvasMount.clientWidth || 480;
    const height = canvasMount.clientHeight || 480;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x070a15, 1);

    canvasMount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a15);
    scene.fog = new THREE.FogExp2(0x070a15, 0.038);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, 1.35, 10.6);
    camera.lookAt(0, 0, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x09061a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.0);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 16, 24, 1.5);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x22d3ee, 14, 24, 1.5);
    fillLight.position.set(4, -2, 4);
    scene.add(fillLight);

    const astrolabeGroup = new THREE.Group();
    scene.add(astrolabeGroup);

    const disposables: Array<{ dispose: () => void }> = [envRT];

    // Central composite 3D core
    const coreGroup = new THREE.Group();
    astrolabeGroup.add(coreGroup);

    const coreGeo = new THREE.DodecahedronGeometry(0.58, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 1.0,
      sheen: 0.6,
      sheenColor: new THREE.Color(0x8b5cf6),
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    const coreRingGeo = new THREE.TorusGeometry(0.84, 0.025, 16, 64);
    const coreRingMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x0e7490,
      emissiveIntensity: 0.8,
    });
    const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat);
    coreRing.rotation.x = Math.PI * 0.42;
    coreGroup.add(coreRing);
    disposables.push(coreRingGeo, coreRingMat);

    // 4 tilted orbital planes
    const orbitGroups: THREE.Group[] = [];
    for (const cfg of RING_CONFIGS) {
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(cfg.tiltX, cfg.tiltY, cfg.tiltZ);
      astrolabeGroup.add(orbitGroup);
      orbitGroups.push(orbitGroup);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.016, 12, 128);
      const torusMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: 0.5,
        roughness: 0.35,
        transparent: true,
        opacity: 0.45,
      });
      const torus = new THREE.Mesh(torusGeo, torusMat);
      torus.rotation.x = Math.PI / 2;
      orbitGroup.add(torus);
      disposables.push(torusGeo, torusMat);
    }

    // 13 interactive 3D satellite nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
    const haloGeo = new THREE.TorusGeometry(0.28, 0.018, 12, 36);
    disposables.push(nodeGeo, haloGeo);

    interface NodeRecord {
      skill: SkillItem;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      mat: THREE.MeshPhysicalMaterial;
      haloMat: THREE.MeshBasicMaterial;
      baseAngle: number;
      radius: number;
      speed: number;
    }

    const nodeRecords: NodeRecord[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    for (const skill of SKILLS_DATA) {
      const ringIdx = Math.min(Math.max(skill.orbitRadius - 1, 0), RING_CONFIGS.length - 1);
      const cfg = RING_CONFIGS[ringIdx];
      const orbitGroup = orbitGroups[ringIdx];

      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x8b5cf6,
        metalness: 0.45,
        roughness: 0.16,
        clearcoat: 0.9,
        emissive: 0x2e1065,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 1,
      });

      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.userData.skillId = skill.id;
      mesh.layers.enable(1);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      mesh.add(halo);

      const baseAngle = (skill.angleOffset * Math.PI) / 180;
      mesh.position.set(Math.cos(baseAngle) * cfg.radius, 0, Math.sin(baseAngle) * cfg.radius);

      orbitGroup.add(mesh);
      clickableMeshes.push(mesh);
      disposables.push(mat, haloMat);

      nodeRecords.push({
        skill,
        mesh,
        halo,
        mat,
        haloMat,
        baseAngle,
        radius: cfg.radius,
        speed: skill.orbitSpeed * 0.16,
      });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster & drag orbit
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let isDragging = false;
    let movedWhileDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = 0;
    let targetRotX = 0.12;
    let smoothRotY = 0;
    let smoothRotX = 0.12;
    let hoveredSkillId: string | null = null;
    let lastRaycastTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedWhileDragging = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) movedWhileDragging = true;
        targetRotY += dx * 0.008;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.7, 0.7);
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      const now = performance.now();
      if (now - lastRaycastTime < 45) return;
      lastRaycastTime = now;

      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        hoveredSkillId = String(hits[0].object.userData.skillId || '');
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredSkillId = null;
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && !movedWhileDragging) {
        const rect = renderer.domElement.getBoundingClientRect();
        _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(_rayMouse, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitId = String(hits[0].object.userData.skillId || '');
          const match = SKILLS_DATA.find((s) => s.id === hitId);
          if (match) propsRef.current.onSelectSkill(match);
        }
      }
      isDragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!canvasMount) return;
      const w = canvasMount.clientWidth || 480;
      const h = canvasMount.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => e.preventDefault();
    const onContextRestored = () => onResize();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let isVisible = true;

    const syncLabels = () => {
      const w = canvasMount.clientWidth || 480;
      const h = canvasMount.clientHeight || 480;
      const { selectedCategory: cat, selectedSkillId: activeId } = propsRef.current;

      for (const rec of nodeRecords) {
        const labelEl = labelRefs.current[rec.skill.id];
        if (!labelEl) continue;

        rec.mesh.getWorldPosition(_worldPos);
        _projPos.copy(_worldPos).project(camera);

        if (_projPos.z > 1 || _projPos.z < -1) {
          labelEl.style.opacity = '0';
          continue;
        }

        const x = ((_projPos.x + 1) / 2) * w;
        const y = ((-_projPos.y + 1) / 2) * h;

        const inFilter = cat === 'All' || rec.skill.category === cat;
        const isSelected = rec.skill.id === activeId;
        const depthFade = THREE.MathUtils.clamp(1.25 - (_projPos.z * 0.5 + 0.35), 0.38, 1);

        labelEl.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 16).toFixed(1)}px, 0) translate(-50%, -100%)`;
        labelEl.style.opacity = inFilter ? (isSelected ? '1' : depthFade.toFixed(2)) : '0.2';
      }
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

    const tick = () => {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      smoothRotY = THREE.MathUtils.damp(smoothRotY, targetRotY, 6, delta);
      smoothRotX = THREE.MathUtils.damp(smoothRotX, targetRotX, 6, delta);
      astrolabeGroup.rotation.y = smoothRotY + elapsed * 0.06;
      astrolabeGroup.rotation.x = smoothRotX;

      coreMesh.rotation.y = elapsed * 0.35;
      coreMesh.rotation.x = elapsed * 0.2;
      coreRing.rotation.z = -elapsed * 0.5;

      const { selectedCategory: cat, selectedSkillId: activeId } = propsRef.current;

      for (const rec of nodeRecords) {
        const theta = rec.baseAngle + elapsed * rec.speed;
        rec.mesh.position.set(Math.cos(theta) * rec.radius, 0, Math.sin(theta) * rec.radius);
        rec.mesh.rotation.y = elapsed * 0.8;

        const isSelected = rec.skill.id === activeId;
        const isHovered = rec.skill.id === hoveredSkillId;
        const inFilter = cat === 'All' || rec.skill.category === cat;

        const targetScale = isSelected ? 1.55 : isHovered ? 1.3 : 1.0;
        const nextScale = THREE.MathUtils.damp(rec.mesh.scale.x, targetScale, 8, delta);
        rec.mesh.scale.setScalar(nextScale);

        rec.mat.color.setHex(isSelected ? 0x22d3ee : 0x8b5cf6);
        rec.mat.emissive.setHex(isSelected ? 0x0e7490 : 0x2e1065);
        rec.mat.emissiveIntensity = isSelected ? 1.2 : 0.55;
        rec.mat.opacity = inFilter ? 1 : 0.24;

        rec.haloMat.opacity = isSelected ? 0.9 : isHovered ? 0.45 : 0;
        rec.halo.lookAt(camera.position);
      }

      astrolabeGroup.updateMatrixWorld(true);
      renderer.render(scene, camera);
      syncLabels();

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
      astrolabeGroup.updateMatrixWorld(true);
      renderer.render(scene, camera);
      syncLabels();
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      for (const d of disposables) {
        d.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === canvasMount) {
        canvasMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-[#070A15] p-6 text-center">
        <p className="text-xs text-slate-400">
          Select any skill on the right to inspect details.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full aspect-square max-h-[460px] overflow-hidden rounded-xl">
      <div
        ref={canvasMountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D orbital constellation of Arjun Sharma's skills"
      />

      {/* 3D-projected semantic DOM labels */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {SKILLS_DATA.map((skill) => {
          const isSelected = skill.id === selectedSkillId;
          const shortLabel =
            skill.name === 'Data Structures & Algorithms'
              ? 'DSA'
              : skill.name === 'Artificial Intelligence'
              ? 'AI'
              : skill.name === 'Problem Solving'
              ? 'Problem Solving'
              : skill.name;

          return (
            <button
              key={skill.id}
              ref={(el) => {
                labelRefs.current[skill.id] = el;
              }}
              type="button"
              onClick={() => onSelectSkill(skill)}
              className={`pointer-events-auto absolute top-0 left-0 rounded px-1.5 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isSelected
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                  : 'bg-[#070A15]/80 text-slate-300 hover:text-white'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
