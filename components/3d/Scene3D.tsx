"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function Scene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 9);

    // 2. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      precision: "mediump",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Multi-Point Atmospheric Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const topLeftLight = new THREE.PointLight(0x38bdf8, 2.5, 25);
    topLeftLight.position.set(-8, 5, 5);
    scene.add(topLeftLight);

    const topRightLight = new THREE.PointLight(0xa855f7, 2.5, 25);
    topRightLight.position.set(8, 5, 5);
    scene.add(topRightLight);

    const bottomLeftLight = new THREE.PointLight(0x06b6d4, 2, 20);
    bottomLeftLight.position.set(-8, -5, 4);
    scene.add(bottomLeftLight);

    const bottomRightLight = new THREE.PointLight(0xec4899, 2, 20);
    bottomRightLight.position.set(8, -5, 4);
    scene.add(bottomRightLight);

    // 4. Spatial Group Distributed Across Entire Viewport
    const spatialUniverse = new THREE.Group();
    scene.add(spatialUniverse);

    // ==========================================
    // SECTOR 1: TOP-RIGHT QUADRANT (Gyroscopic Halo)
    // ==========================================
    const trGroup = new THREE.Group();
    trGroup.position.set(4.8, 2.4, -1);
    spatialUniverse.add(trGroup);

    const trOuterRingGeo = new THREE.TorusGeometry(1.4, 0.035, 16, 60);
    const trOuterRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.65,
    });
    const trOuterRing = new THREE.Mesh(trOuterRingGeo, trOuterRingMat);
    trGroup.add(trOuterRing);

    const trInnerRingGeo = new THREE.TorusGeometry(0.95, 0.028, 16, 50);
    const trInnerRingMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.6,
    });
    const trInnerRing = new THREE.Mesh(trInnerRingGeo, trInnerRingMat);
    trGroup.add(trInnerRing);

    const trCoreGeo = new THREE.OctahedronGeometry(0.4, 0);
    const trCoreMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x2563eb,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.55,
    });
    const trCore = new THREE.Mesh(trCoreGeo, trCoreMat);
    trGroup.add(trCore);

    // ==========================================
    // SECTOR 2: TOP-LEFT QUADRANT (Holographic Crystal Cluster)
    // ==========================================
    const tlGroup = new THREE.Group();
    tlGroup.position.set(-4.9, 2.3, -1.2);
    spatialUniverse.add(tlGroup);

    const tlIcosaGeo = new THREE.IcosahedronGeometry(0.85, 0);
    const tlIcosaMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.4,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.5,
    });
    const tlIcosa = new THREE.Mesh(tlIcosaGeo, tlIcosaMat);
    tlGroup.add(tlIcosa);

    const tlWireGeo = new THREE.IcosahedronGeometry(0.88, 0);
    const tlWireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const tlWire = new THREE.Mesh(tlWireGeo, tlWireMat);
    tlGroup.add(tlWire);

    // ==========================================
    // SECTOR 3: BOTTOM-LEFT QUADRANT (Quantum Orbital Torus)
    // ==========================================
    const blGroup = new THREE.Group();
    blGroup.position.set(-5.0, -2.6, -1.5);
    spatialUniverse.add(blGroup);

    const blRingGeo = new THREE.TorusGeometry(1.2, 0.03, 16, 50);
    const blRingMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.6,
    });
    const blRing = new THREE.Mesh(blRingGeo, blRingMat);
    blGroup.add(blRing);

    const blDiamondGeo = new THREE.TetrahedronGeometry(0.42, 0);
    const blDiamondMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.6,
    });
    const blDiamond = new THREE.Mesh(blDiamondGeo, blDiamondMat);
    blGroup.add(blDiamond);

    // ==========================================
    // SECTOR 4: BOTTOM-RIGHT QUADRANT (Polyhedral Prism Matrix)
    // ==========================================
    const brGroup = new THREE.Group();
    brGroup.position.set(5.1, -2.7, -1.8);
    spatialUniverse.add(brGroup);

    const brPolyGeo = new THREE.DodecahedronGeometry(0.75, 0);
    const brPolyMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0xdb2777,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.5,
    });
    const brPoly = new THREE.Mesh(brPolyGeo, brPolyMat);
    brGroup.add(brPoly);

    const brWire = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.78, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.35 })
    );
    brGroup.add(brWire);

    // ==========================================
    // FULL-SCREEN WIDE-FIELD DRIFTING PRISMS (Across entire screen perimeter)
    // ==========================================
    const floatingNodesGroup = new THREE.Group();
    spatialUniverse.add(floatingNodesGroup);

    const nodeConfigs = [
      { pos: [-6.5, 0.2, -2.5], size: 0.32, color: 0x38bdf8, speed: 0.4, type: "oct" },
      { pos: [6.8, 0.4, -2.5], size: 0.35, color: 0xa855f7, speed: 0.35, type: "tet" },
      { pos: [-2.2, 4.2, -3.0], size: 0.28, color: 0x06b6d4, speed: 0.5, type: "oct" },
      { pos: [2.4, 4.3, -3.0], size: 0.3, color: 0x8b5cf6, speed: 0.45, type: "tet" },
      { pos: [-2.0, -4.5, -3.2], size: 0.32, color: 0xec4899, speed: 0.38, type: "oct" },
      { pos: [2.2, -4.6, -3.2], size: 0.34, color: 0x3b82f6, speed: 0.42, type: "tet" },
      { pos: [-7.2, -1.8, -4.0], size: 0.25, color: 0x60a5fa, speed: 0.3, type: "tet" },
      { pos: [7.2, -1.9, -4.0], size: 0.26, color: 0xc084fc, speed: 0.32, type: "oct" },
    ];

    const nodeMeshes: { mesh: THREE.Mesh; config: typeof nodeConfigs[0]; initialY: number }[] = [];

    nodeConfigs.forEach((cfg) => {
      const geom =
        cfg.type === "oct"
          ? new THREE.OctahedronGeometry(cfg.size, 0)
          : new THREE.TetrahedronGeometry(cfg.size, 0);

      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.8,
        transparent: true,
        opacity: 0.6,
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);

      const wire = new THREE.Mesh(
        geom,
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.3 })
      );
      mesh.add(wire);

      floatingNodesGroup.add(mesh);
      nodeMeshes.push({ mesh, config: cfg, initialY: cfg.pos[1] });
    });

    // ==========================================
    // FULL-VIEWPORT STARFIELD CONSTELLATION DUST (180 Points Spanning Entire Screen)
    // ==========================================
    const particleCount = 180;
    const posArray = new Float32Array(particleCount * 3);
    const colArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Wide full screen coverage (X: -18 to +18, Y: -14 to +14, Z: -8 to +3)
      posArray[i * 3] = (Math.random() - 0.5) * 36;
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 26;
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const factor = Math.random();
      if (factor < 0.35) {
        colArray[i * 3] = 0.22;
        colArray[i * 3 + 1] = 0.55;
        colArray[i * 3 + 2] = 0.98; // Luminous Blue
      } else if (factor < 0.7) {
        colArray[i * 3] = 0.68;
        colArray[i * 3 + 1] = 0.35;
        colArray[i * 3 + 2] = 0.98; // Vibrant Purple
      } else {
        colArray[i * 3] = 0.05;
        colArray[i * 3 + 1] = 0.78;
        colArray[i * 3 + 2] = 0.88; // Radiant Cyan
      }
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colArray, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Mouse Parallax Across the Whole Viewport
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isVisible = true;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2.5;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2.5;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize, { passive: true });

    let animationFrameId: number;

    // 6. Smooth Animation Loop (60–120 FPS)
    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const t = time * 0.001;

      // Mouse Parallax
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX * 0.8;
      camera.position.y = -targetY * 0.6;
      camera.lookAt(0, 0, 0);

      // Top-Right Gyro Rings Rotation
      trOuterRing.rotation.x = t * 0.3;
      trOuterRing.rotation.y = t * 0.4;
      trInnerRing.rotation.y = -t * 0.35;
      trInnerRing.rotation.z = t * 0.25;
      trCore.rotation.x = t * 0.5;
      trCore.rotation.y = t * 0.6;
      trGroup.position.y = 2.4 + Math.sin(t * 1.2) * 0.15;

      // Top-Left Crystal Rotation
      tlGroup.rotation.x = t * 0.25;
      tlGroup.rotation.y = t * 0.3;
      tlGroup.position.y = 2.3 + Math.sin(t * 1.1 + 1.0) * 0.18;

      // Bottom-Left Quantum Ring & Diamond
      blRing.rotation.x = t * 0.35;
      blRing.rotation.z = -t * 0.25;
      blDiamond.rotation.y = t * 0.5;
      blDiamond.rotation.x = t * 0.4;
      blGroup.position.y = -2.6 + Math.sin(t * 1.3 + 2.0) * 0.16;

      // Bottom-Right Polyhedral Matrix
      brGroup.rotation.x = t * 0.2;
      brGroup.rotation.y = -t * 0.3;
      brGroup.position.y = -2.7 + Math.sin(t * 1.0 + 3.0) * 0.15;

      // Floating Edge Nodes Waves
      for (let i = 0; i < nodeMeshes.length; i++) {
        const { mesh, config, initialY } = nodeMeshes[i];
        mesh.rotation.x += config.speed * 0.03;
        mesh.rotation.y += config.speed * 0.04;
        mesh.position.y = initialY + Math.sin(t * 1.1 + i * 1.2) * 0.2;
      }

      // Constellation Drift
      particles.rotation.y = t * 0.015;
      particles.rotation.x = Math.sin(t * 0.008) * 0.04;

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      cleanupScene(scene);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden opacity-90">
      {/* 4-Corner Full-Screen Ambient Glows */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[550px] h-[550px] rounded-full bg-gradient-to-br from-blue-500/15 to-cyan-500/10 blur-[110px]"
        style={{ transform: "translateZ(0)", willChange: "transform" }}
      />
      <div
        className="absolute top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-purple-500/15 to-indigo-500/10 blur-[110px]"
        style={{ transform: "translateZ(0)", willChange: "transform" }}
      />
      <div
        className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-500/15 to-emerald-500/10 blur-[110px]"
        style={{ transform: "translateZ(0)", willChange: "transform" }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-pink-500/15 to-purple-500/10 blur-[110px]"
        style={{ transform: "translateZ(0)", willChange: "transform" }}
      />
      <div ref={mountRef} className="w-full h-full" style={{ transform: "translateZ(0)" }} />
    </div>
  );
}

function cleanupScene(scene: THREE.Scene) {
  scene.traverse((object: any) => {
    if (object.geometry) object.geometry.dispose();
    if (object.material) {
      if (Array.isArray(object.material)) {
        object.material.forEach((m: any) => m.dispose());
      } else {
        object.material.dispose();
      }
    }
  });
}
