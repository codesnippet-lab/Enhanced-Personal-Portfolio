import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';

interface ProjectsGallery3DProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onInspectActive: (project: ProjectItem) => void;
}

const _rayMouse = new THREE.Vector2();

export function ProjectsGallery3D({
  activeIndex,
  onSelectIndex,
  onInspectActive,
}: ProjectsGallery3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({ activeIndex, onSelectIndex, onInspectActive });
  propsRef.current = { activeIndex, onSelectIndex, onInspectActive };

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

    const width = canvasMount.clientWidth || 960;
    const height = canvasMount.clientHeight || 440;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x050711, 1);

    canvasMount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050711);
    scene.fog = new THREE.FogExp2(0x050711, 0.052);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0.55, 8.2);
    camera.lookAt(0, 0.1, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0a071a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 1.9);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 16, 22, 1.5);
    violetLight.position.set(-4.5, 2.2, 2.5);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 14, 22, 1.5);
    cyanLight.position.set(4.5, 1.5, 2.5);
    scene.add(cyanLight);

    const disposables: Array<{ dispose: () => void }> = [envRT];

    // Architectural dark gallery floor + grid
    const floorGeo = new THREE.PlaneGeometry(40, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x060914,
      metalness: 0.72,
      roughness: 0.28,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -1.65;
    scene.add(floorMesh);
    disposables.push(floorGeo, floorMat);

    const gridHelper = new THREE.GridHelper(32, 32, 0x4c1d95, 0x17203d);
    gridHelper.position.y = -1.63;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.42;
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry, gridMat);

    // Build 4 composite 3D project exhibition monoliths
    const textureLoader = new THREE.TextureLoader();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const frameGeo = new THREE.BoxGeometry(3.52, 2.12, 0.16);
    const trimGeo = new THREE.BoxGeometry(3.58, 2.18, 0.08);
    const pedestalGeo = new THREE.BoxGeometry(2.4, 0.16, 0.7);
    const screenGeo = new THREE.PlaneGeometry(3.26, 1.84);
    disposables.push(frameGeo, trimGeo, pedestalGeo, screenGeo);

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1022,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.85,
    });
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x11172d,
      metalness: 0.85,
      roughness: 0.3,
    });
    disposables.push(frameMat, pedestalMat);

    interface MonolithRecord {
      project: ProjectItem;
      index: number;
      group: THREE.Group;
      trimMat: THREE.MeshStandardMaterial;
      screenMat: THREE.MeshStandardMaterial;
      hitMesh: THREE.Mesh;
    }

    const monoliths: MonolithRecord[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    PROJECTS_DATA.forEach((project, idx) => {
      const group = new THREE.Group();
      scene.add(group);

      const trimMat = new THREE.MeshStandardMaterial({
        color: 0x3b0764,
        metalness: 0.7,
        roughness: 0.25,
        emissive: 0x3b0764,
        emissiveIntensity: 0.45,
      });
      const trimMesh = new THREE.Mesh(trimGeo, trimMat);
      trimMesh.position.z = -0.02;
      group.add(trimMesh);

      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.userData.projectIndex = idx;
      frameMesh.layers.enable(1);
      group.add(frameMesh);

      const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
      pedestal.position.set(0, -1.28, 0);
      group.add(pedestal);

      const screenMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.3,
        metalness: 0.1,
        emissive: 0x111827,
        emissiveIntensity: 0.18,
      });

      textureLoader.load(
        project.image,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAnisotropy;
          screenMat.map = tex;
          screenMat.needsUpdate = true;
          disposables.push(tex);
        },
        undefined,
        () => {
          screenMat.color.setHex(0x1e1b4b);
        }
      );

      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.position.z = 0.086;
      screenMesh.userData.projectIndex = idx;
      screenMesh.layers.enable(1);
      group.add(screenMesh);

      clickableMeshes.push(frameMesh, screenMesh);
      disposables.push(trimMat, screenMat);

      monoliths.push({
        project,
        index: idx,
        group,
        trimMat,
        screenMat,
        hitMesh: screenMesh,
      });
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerX = 0;
    let pointerY = 0;
    let hoveredIndex: number | null = null;
    let dragStartX = 0;
    let isPointerDown = false;
    let lastRaycast = 0;

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      dragStartX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;

      _rayMouse.set(pointerX, pointerY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        hoveredIndex = Number(hits[0].object.userData.projectIndex);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredIndex = null;
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const dx = e.clientX - dragStartX;

      if (Math.abs(dx) > 42) {
        const count = PROJECTS_DATA.length;
        const curr = propsRef.current.activeIndex;
        const next = dx < 0 ? (curr + 1) % count : (curr - 1 + count) % count;
        propsRef.current.onSelectIndex(next);
        return;
      }

      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const clickedIdx = Number(hits[0].object.userData.projectIndex);
        if (clickedIdx === propsRef.current.activeIndex) {
          propsRef.current.onInspectActive(PROJECTS_DATA[clickedIdx]);
        } else {
          propsRef.current.onSelectIndex(clickedIdx);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!canvasMount) return;
      const w = canvasMount.clientWidth || 960;
      const h = canvasMount.clientHeight || 440;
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
    let smoothCamX = 0;
    let smoothCamY = 0.55;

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
      const currentIdx = propsRef.current.activeIndex;
      const total = PROJECTS_DATA.length;

      smoothCamX = THREE.MathUtils.damp(smoothCamX, pointerX * 0.35, 5, delta);
      smoothCamY = THREE.MathUtils.damp(smoothCamY, 0.55 + pointerY * 0.18, 5, delta);
      camera.position.set(smoothCamX, smoothCamY, 8.2);
      camera.lookAt(0, 0.05, 0);

      for (const m of monoliths) {
        // Compute shortest circular slot offset (-1, 0, +1, +2)
        let offset = m.index - currentIdx;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const isActive = offset === 0;
        const isHovered = hoveredIndex === m.index;

        const targetX = offset * 3.75;
        const targetZ = isActive ? 1.55 : -1.05 - Math.abs(offset) * 0.65;
        const targetY = (isActive ? 0.18 : -0.08) + Math.sin(elapsed * 1.1 + m.index) * 0.05;
        const targetRotY = offset * -0.34 + (isActive ? pointerX * 0.08 : 0);
        const targetScale = isActive ? (isHovered ? 1.04 : 1.0) : isHovered ? 0.86 : 0.8;

        m.group.position.x = THREE.MathUtils.damp(m.group.position.x, targetX, 6.5, delta);
        m.group.position.y = THREE.MathUtils.damp(m.group.position.y, targetY, 6.5, delta);
        m.group.position.z = THREE.MathUtils.damp(m.group.position.z, targetZ, 6.5, delta);
        m.group.rotation.y = THREE.MathUtils.damp(m.group.rotation.y, targetRotY, 6.5, delta);

        const nextScale = THREE.MathUtils.damp(m.group.scale.x, targetScale, 6.5, delta);
        m.group.scale.setScalar(nextScale);

        m.trimMat.color.setHex(isActive ? 0x22d3ee : 0x6d28d9);
        m.trimMat.emissive.setHex(isActive ? 0x0891b2 : 0x3b0764);
        m.trimMat.emissiveIntensity = isActive ? 0.95 : 0.35;
      }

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
      // Snap once for reduced motion
      const currentIdx = propsRef.current.activeIndex;
      const total = PROJECTS_DATA.length;
      for (const m of monoliths) {
        let offset = m.index - currentIdx;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        const isActive = offset === 0;
        m.group.position.set(offset * 3.75, isActive ? 0.18 : -0.08, isActive ? 1.55 : -1.05);
        m.group.rotation.y = offset * -0.34;
        m.group.scale.setScalar(isActive ? 1 : 0.8);
      }
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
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
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full overflow-hidden rounded-t-2xl sm:h-[420px]"
    >
      <div
        ref={canvasMountRef}
        className="h-full w-full"
        aria-label="Interactive 3D exhibition gallery of Arjun Sharma's projects"
      />
    </div>
  );
}
