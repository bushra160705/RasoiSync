import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 320;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const group = new THREE.Group();
    scene.add(group);

    // Core wireframe icosahedron (#146ef5)
    const icoGeom = new THREE.IcosahedronGeometry(1.15, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x146ef5,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const icosahedron = new THREE.Mesh(icoGeom, icoMat);
    group.add(icosahedron);

    // Inner accent core (#10b981)
    const innerGeom = new THREE.IcosahedronGeometry(0.62, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    group.add(innerCore);

    // Orbiting rings
    const ringGeom1 = new THREE.TorusGeometry(1.65, 0.015, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x146ef5,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    group.add(ring1);

    const ringGeom2 = new THREE.TorusGeometry(1.95, 0.012, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    ring2.rotation.x = -Math.PI / 2.8;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    // Subtle floating particles in #146ef5 and #10b981
    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const blueColor = new THREE.Color(0x146ef5);
    const emeraldColor = new THREE.Color(0x10b981);

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1.7 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = i % 2 === 0 ? blueColor : emeraldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeom = new THREE.BufferGeometry();
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particlesGeom, particlesMat);
    group.add(particles);

    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = (e.clientY / window.innerHeight) * 2 - 1;
      targetMouseX = normX * 0.35;
      targetMouseY = normY * 0.25;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 360;
      const nextH = container.clientHeight || 320;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      icosahedron.rotation.y += 0.004;
      icosahedron.rotation.x += 0.002;
      innerCore.rotation.y -= 0.006;
      ring1.rotation.z += 0.003;
      ring2.rotation.z -= 0.0025;
      particles.rotation.y += 0.0015;

      group.rotation.y += (targetMouseX - group.rotation.y) * 0.05;
      group.rotation.x += (targetMouseY - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();

      icoGeom.dispose();
      icoMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-[320px] md:h-[380px] relative pointer-events-none select-none"
    />
  );
}
