"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            65,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 6;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Subtle indigo / cyan / slate starfield
        const particleCount = 1200;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const palette = [
            new THREE.Color("#6366F1"), // Indigo
            new THREE.Color("#22D3EE"), // Cyan
            new THREE.Color("#818CF8"), // Soft indigo
            new THREE.Color("#94A3B8"), // Slate
        ];

        for (let i = 0; i < particleCount; i++) {
            const idx = i * 3;
            positions[idx] = (Math.random() - 0.5) * 24;
            positions[idx + 1] = (Math.random() - 0.5) * 24;
            positions[idx + 2] = (Math.random() - 0.5) * 18;

            const c = palette[i % palette.length];
            colors[idx] = c.r;
            colors[idx + 1] = c.g;
            colors[idx + 2] = c.b;
        }

        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 0.035,
            vertexColors: true,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        // Minimalist architectural wireframes in background
        const geometries = [
            new THREE.IcosahedronGeometry(1.15, 1),
            new THREE.OctahedronGeometry(0.85, 0),
            new THREE.TorusKnotGeometry(0.65, 0.16, 96, 16),
        ];

        const wireColors = [0x6366f1, 0x22d3ee, 0xa855f7];
        const meshes: THREE.Mesh[] = [];
        const materials: THREE.MeshBasicMaterial[] = [];

        const placements = [
            { x: -4.2, y: 2.0, z: -2.2 },
            { x: 4.5, y: -1.6, z: -2.8 },
            { x: 0.4, y: -3.2, z: -4.0 },
        ];

        placements.forEach((pos, idx) => {
            const mat = new THREE.MeshBasicMaterial({
                color: wireColors[idx % wireColors.length],
                transparent: true,
                opacity: 0.11,
                wireframe: true,
            });
            materials.push(mat);

            const mesh = new THREE.Mesh(geometries[idx], mat);
            mesh.position.set(pos.x, pos.y, pos.z);
            scene.add(mesh);
            meshes.push(mesh);

            gsap.to(mesh.rotation, {
                x: Math.PI * 2,
                y: Math.PI * 2,
                duration: 38 + idx * 8,
                repeat: -1,
                ease: "none",
            });

            gsap.to(mesh.position, {
                y: pos.y + (idx % 2 === 0 ? 0.55 : -0.55),
                duration: 7 + idx * 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        });

        // Smooth pointer parallax
        const handleMouseMove = (event: MouseEvent) => {
            const nx = (event.clientX / window.innerWidth) * 2 - 1;
            const ny = -(event.clientY / window.innerHeight) * 2 + 1;

            gsap.to(camera.position, {
                x: nx * 0.35,
                y: ny * 0.35,
                duration: 1.8,
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });

        // Gentle scroll-linked depth
        const scrollTrigger = ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            onUpdate: (self) => {
                const progress = self.progress;
                particles.rotation.y = progress * Math.PI * 0.75;
                particles.rotation.x = progress * Math.PI * 0.25;
                camera.position.z = 6 + progress * 2.2;
            },
        });

        let animationId = 0;
        const animate = () => {
            animationId = requestAnimationFrame(animate);
            particles.rotation.y += 0.00035;
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        };

        window.addEventListener("resize", handleResize);

        return () => {
            scrollTrigger.kill();
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationId);

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }

            renderer.dispose();
            particleGeometry.dispose();
            particleMaterial.dispose();
            geometries.forEach((g) => g.dispose());
            materials.forEach((m) => m.dispose());
        };
    }, []);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none opacity-90"
        />
    );
}
