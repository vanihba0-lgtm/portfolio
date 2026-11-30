import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface DeadpoolSceneProps {
  onModelClick?: () => void;
  onScrollStageChange?: (stageIndex: number) => void;
}

const KEYFRAMES = [
  { p: 0.0, yaw: 0, camX: 0, camYOffset: 0.14, dist: 4.25 },
  { p: 0.22, yaw: -0.45, camX: -0.14, camYOffset: 0.16, dist: 4.15 },
  { p: 0.48, yaw: 0.55, camX: 0.12, camYOffset: 0.14, dist: 4.35 },
  { p: 0.74, yaw: Math.PI * 1.05, camX: -0.08, camYOffset: 0.18, dist: 4.45 },
  { p: 1.0, yaw: Math.PI * 2, camX: 0, camYOffset: 0.14, dist: 4.25 },
];

function sampleChoreography(p: number) {
  const clamped = THREE.MathUtils.clamp(p, 0, 1);
  let i = 0;
  while (i < KEYFRAMES.length - 2 && clamped > KEYFRAMES[i + 1].p) {
    i++;
  }
  const a = KEYFRAMES[i];
  const b = KEYFRAMES[i + 1];
  const span = Math.max(0.0001, b.p - a.p);
  const t = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1);

  return {
    yaw: THREE.MathUtils.lerp(a.yaw, b.yaw, t),
    camX: THREE.MathUtils.lerp(a.camX, b.camX, t),
    camYOffset: THREE.MathUtils.lerp(a.camYOffset, b.camYOffset, t),
    dist: THREE.MathUtils.lerp(a.dist, b.dist, t),
    fullFactor: THREE.MathUtils.smoothstep(clamped, 0.04, 0.28),
  };
}

export function DeadpoolScene({
  onModelClick,
  onScrollStageChange,
}: DeadpoolSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onClickRef = useRef(onModelClick);
  const onStageRef = useRef(onScrollStageChange);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    onClickRef.current = onModelClick;
  }, [onModelClick]);

  useEffect(() => {
    onStageRef.current = onScrollStageChange;
  }, [onScrollStageChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.08, 50);
    camera.position.set(0, 1.42, 4.25);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Deadpool dramatic studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5f5, 2.15);
    keyLight.position.set(2.2, 3.6, 3.4);
    scene.add(keyLight);

    const crimsonRimLeft = new THREE.PointLight(0xff1e2d, 11, 10);
    crimsonRimLeft.position.set(-2.3, 2.2, -1.5);
    scene.add(crimsonRimLeft);

    const crimsonRimFloor = new THREE.PointLight(0xdc2626, 6, 8);
    crimsonRimFloor.position.set(0, 0.35, 1.5);
    scene.add(crimsonRimFloor);

    const steelRimRight = new THREE.DirectionalLight(0x93c5fd, 1.25);
    steelRimRight.position.set(2.8, 2.0, -2.5);
    scene.add(steelRimRight);

    // Tactical Crimson Holo-Pad under full suit
    const padGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.74, 64),
      new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    outerRing.rotation.x = -Math.PI / 2;
    padGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.45, 48),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.002;
    padGroup.add(innerRing);

    const glowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.68, 48),
      new THREE.MeshBasicMaterial({
        color: 0x991b1b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    glowDisc.rotation.x = -Math.PI / 2;
    glowDisc.position.y = -0.002;
    padGroup.add(glowDisc);

    padGroup.position.y = 0.01;
    scene.add(padGroup);

    // Floating Deadpool ember particles
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 1] = Math.random() * 3.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.4;
      speeds[i] = 0.16 + Math.random() * 0.34;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xef4444,
      size: 0.026,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Character rig references
    let characterRoot: THREE.Group | null = null;
    let headPivot: THREE.Object3D | null = null;
    let rightArmPivot: THREE.Object3D | null = null;
    let leftArmPivot: THREE.Object3D | null = null;
    let rightLegPivot: THREE.Object3D | null = null;
    let leftLegPivot: THREE.Object3D | null = null;
    let waistPivot: THREE.Object3D | null = null;

    let fullCenterY = 1.02;
    let headBaseRotX = 0;
    let headBaseRotY = 0;
    let actionPulse = 0;

    const loader = new GLTFLoader();
    loader.load(
      `${import.meta.env.BASE_URL}model.glb`,
      (gltf) => {
        const root = gltf.scene;
        // GLB face normal points toward -Z; rotate 180deg so the face looks toward +Z camera
        root.rotation.y = Math.PI;
        characterRoot = new THREE.Group();
        characterRoot.add(root);

        root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              const std = mat as THREE.MeshStandardMaterial;
              if (std.map) {
                std.map.magFilter = THREE.NearestFilter;
                std.map.minFilter = THREE.NearestFilter;
                std.map.generateMipmaps = false;
                std.map.colorSpace = THREE.SRGBColorSpace;
                std.map.needsUpdate = true;
              }
              if (obj.name.includes('Layer') || std.transparent) {
                std.transparent = true;
                std.alphaTest = 0.1;
                std.side = THREE.DoubleSide;
              }
              std.roughness = 0.72;
              std.metalness = 0.08;
              std.needsUpdate = true;
            });
          }

          if (obj.name === 'Head' && obj.children.length > 0) {
            headPivot = obj;
            headBaseRotX = obj.rotation.x;
            headBaseRotY = obj.rotation.y;
          } else if (obj.name === 'Right Arm' && obj.children.length > 0) {
            rightArmPivot = obj;
          } else if (obj.name === 'Left Arm' && obj.children.length > 0) {
            leftArmPivot = obj;
          } else if (obj.name === 'Right Leg' && obj.children.length > 0) {
            rightLegPivot = obj;
          } else if (obj.name === 'Left Leg' && obj.children.length > 0) {
            leftLegPivot = obj;
          } else if (obj.name === 'Waist') {
            waistPivot = obj;
          }
        });

        const fullBox = new THREE.Box3().setFromObject(root);
        const fullCenter = new THREE.Vector3();
        fullBox.getCenter(fullCenter);
        fullCenterY = fullCenter.y;

        scene.add(characterRoot);
        setLoadState('ready');
      },
      undefined,
      () => {
        setLoadState('error');
      }
    );

    // Scroll + drag + mouse tracking
    let targetScroll = 0;
    let smoothScroll = 0;
    let lastStage = -1;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

      const stage =
        targetScroll < 0.12
          ? 0
          : targetScroll < 0.36
            ? 1
            : targetScroll < 0.62
              ? 2
              : targetScroll < 0.86
                ? 3
                : 4;
      if (stage !== lastStage) {
        lastStage = stage;
        onStageRef.current?.(stage);
      }
    };
    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });

    const pointer = { x: 0, y: 0 };
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let pointerDownPos = { x: 0, y: 0 };
    let dragYawOffset = 0;
    let dragPitchOffset = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        dragStart = { x: e.clientX, y: e.clientY };
        dragYawOffset += dx * 0.008;
        dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dy * 0.004, -0.35, 0.35);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const distMoved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (distMoved < 6) {
        actionPulse = 1;
        onClickRef.current?.();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0, 1.79, 0);
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      smoothScroll = THREE.MathUtils.lerp(smoothScroll, targetScroll, 1 - Math.exp(-8 * dt));
      if (!isDragging) {
        dragYawOffset = THREE.MathUtils.lerp(dragYawOffset, 0, dt * 1.4);
        dragPitchOffset = THREE.MathUtils.lerp(dragPitchOffset, 0, dt * 2.0);
      }

      const pose = sampleChoreography(smoothScroll);

      // Adjust distance slightly on narrower viewports so the model fits comfortably in the center
      const aspectBoost = camera.aspect < 1 ? 1.25 : 1.0;

      // Keep the full character centered below the Hero Name at p = 0, then settle cleanly at center while scrolling.
      const heroLookY = fullCenterY + 0.28;
      const scrollLookY = fullCenterY + 0.06;
      const targetLookY = THREE.MathUtils.lerp(heroLookY, scrollLookY, pose.fullFactor);
      lookTarget.set(0, targetLookY, 0);

      const camDist = pose.dist * aspectBoost;
      camera.position.set(
        pose.camX,
        lookTarget.y + pose.camYOffset + dragPitchOffset,
        camDist
      );
      camera.lookAt(lookTarget);

      if (characterRoot) {
        // Scroll-driven turntable + subtle idle hover
        characterRoot.rotation.y = pose.yaw + dragYawOffset;
        characterRoot.position.y = Math.sin(elapsed * 2.0) * 0.015;

        // Head tracks cursor smoothly
        if (headPivot) {
          const trackY = THREE.MathUtils.clamp(pointer.x * 0.36, -0.48, 0.48);
          const trackX = THREE.MathUtils.clamp(pointer.y * 0.22, -0.3, 0.3);
          const scrollNod = Math.sin(smoothScroll * Math.PI * 3) * 0.08 * pose.fullFactor;
          const pulseRoll = actionPulse > 0 ? Math.sin(actionPulse * Math.PI * 2) * 0.2 : 0;

          headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, headBaseRotY + trackY, dt * 7);
          headPivot.rotation.x = THREE.MathUtils.lerp(
            headPivot.rotation.x,
            headBaseRotX + trackX + scrollNod,
            dt * 7
          );
          headPivot.rotation.z = THREE.MathUtils.lerp(headPivot.rotation.z, pulseRoll, dt * 10);
        }

        // Scroll-choreographed stride / superhero pose on arms, legs & waist
        const stride = Math.sin(smoothScroll * Math.PI * 5.0) * 0.42 * pose.fullFactor;
        const idleSway = Math.sin(elapsed * 1.7) * 0.05 * pose.fullFactor;

        if (rightArmPivot) {
          rightArmPivot.rotation.x = stride + idleSway;
          rightArmPivot.rotation.z =
            -0.08 * pose.fullFactor - (actionPulse > 0 ? actionPulse * 0.45 : 0);
        }
        if (leftArmPivot) {
          leftArmPivot.rotation.x = -stride - idleSway;
          leftArmPivot.rotation.z = 0.08 * pose.fullFactor;
        }
        if (rightLegPivot) {
          rightLegPivot.rotation.x = -stride * 0.68;
        }
        if (leftLegPivot) {
          leftLegPivot.rotation.x = stride * 0.68;
        }
        if (waistPivot) {
          waistPivot.rotation.y = Math.sin(smoothScroll * Math.PI * 2.0) * 0.14 * pose.fullFactor;
        }
      }

      if (actionPulse > 0) {
        actionPulse = Math.max(0, actionPulse - dt * 1.8);
      }

      // Keep holo-pad subtly visible at top and brighter on scroll
      const padIntensity = THREE.MathUtils.lerp(0.55, 1.0, pose.fullFactor);
      (outerRing.material as THREE.MeshBasicMaterial).opacity = 0.72 * padIntensity;
      (innerRing.material as THREE.MeshBasicMaterial).opacity = 0.28 * padIntensity;
      (glowDisc.material as THREE.MeshBasicMaterial).opacity = 0.16 * padIntensity;
      outerRing.rotation.z = elapsed * 0.3;
      innerRing.rotation.z = -elapsed * 0.45;

      // Floating embers
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + speeds[i] * dt;
        if (py > 3.0) py = 0;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="dp-fixed-canvas" aria-label="Interactive 3D Character">
      {loadState === 'loading' && (
        <div className="dp-loader">
          <span className="dp-loader-dot" />
          <span>INITIALIZING 3D RIG...</span>
        </div>
      )}
      {loadState === 'error' && (
        <div className="dp-loader">
          <span>Could not load /model.glb</span>
        </div>
      )}
    </div>
  );
}
