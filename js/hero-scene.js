import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js";

const visual = document.querySelector(".hero-visual");
const canvas = document.getElementById("heroCanvas");

if (visual && canvas) {
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0, 9.5);

        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "low-power"
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        scene.add(new THREE.AmbientLight(0xddebff, 1.5));

        const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
        keyLight.position.set(-4, 5, 7);
        scene.add(keyLight);

        const rimLight = new THREE.PointLight(0x079de0, 20, 12);
        rimLight.position.set(4, 2, 1);
        scene.add(rimLight);

        const display = new THREE.Group();
        display.rotation.set(-0.1, -0.16, -0.035);
        scene.add(display);

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(5.9, 2.72, 0.2),
            new THREE.MeshPhysicalMaterial({
                color: 0x0a3475,
                metalness: 0.72,
                roughness: 0.25,
                clearcoat: 0.8
            })
        );
        frame.position.set(0, 0.22, 0);
        display.add(frame);

        const imagePlane = new THREE.Mesh(
            new THREE.PlaneGeometry(5.68, 2.42),
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        imagePlane.position.set(0, 0.22, 0.108);
        display.add(imagePlane);

        const stand = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.55, 0.16),
            new THREE.MeshPhysicalMaterial({ color: 0x1b5b9c, metalness: 0.82, roughness: 0.28 })
        );
        stand.position.set(0, -1.42, -0.04);
        display.add(stand);

        const base = new THREE.Mesh(
            new THREE.BoxGeometry(1.7, 0.12, 0.72),
            new THREE.MeshPhysicalMaterial({ color: 0x123b7a, metalness: 0.76, roughness: 0.3 })
        );
        base.position.set(0, -1.72, 0.08);
        display.add(base);

        const statusLight = new THREE.Mesh(
            new THREE.SphereGeometry(0.035, 16, 12),
            new THREE.MeshBasicMaterial({ color: 0xffd600 })
        );
        statusLight.position.set(2.78, -1.05, 0.12);
        display.add(statusLight);

        const halo = new THREE.Mesh(
            new THREE.TorusGeometry(3.2, 0.012, 8, 120),
            new THREE.MeshBasicMaterial({ color: 0x079de0, transparent: true, opacity: 0.58 })
        );
        halo.position.set(0, 0.1, -1.25);
        halo.rotation.set(0.75, -0.2, -0.48);
        scene.add(halo);

        const accentRing = new THREE.Mesh(
            new THREE.TorusGeometry(2.8, 0.009, 8, 120),
            new THREE.MeshBasicMaterial({ color: 0xffd600, transparent: true, opacity: 0.6 })
        );
        accentRing.position.set(0, 0.1, -1.4);
        accentRing.rotation.set(0.25, 0.55, 0.7);
        scene.add(accentRing);

        const floaters = [
            { geometry: new THREE.IcosahedronGeometry(0.2, 0), color: 0xffd600, position: [-3.1, 1.9, 0.4] },
            { geometry: new THREE.OctahedronGeometry(0.17), color: 0x079de0, position: [3.1, 1.45, -0.2] },
            { geometry: new THREE.IcosahedronGeometry(0.12, 0), color: 0xa9d9ff, position: [-2.9, -1.8, 0.5] }
        ].map(({ geometry, color, position }) => {
            const mesh = new THREE.Mesh(
                geometry,
                new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.24, emissive: color, emissiveIntensity: 0.16 })
            );
            mesh.position.set(...position);
            scene.add(mesh);
            return mesh;
        });

        const textureLoader = new THREE.TextureLoader();
        textureLoader.load(
            new URL("../assets/kict-hero.webp", import.meta.url).href,
            (texture) => {
                texture.colorSpace = THREE.SRGBColorSpace;
                imagePlane.material.map = texture;
                imagePlane.material.needsUpdate = true;
                visual.classList.add("scene-ready");
                render();
            },
            undefined,
            () => console.warn("KICT hero image could not be loaded into the 3D scene.")
        );

        const pointer = { x: 0, y: 0 };
        visual.addEventListener("pointermove", (event) => {
            const bounds = visual.getBoundingClientRect();
            pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
            pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        });
        visual.addEventListener("pointerleave", () => {
            pointer.x = 0;
            pointer.y = 0;
        });

        function resize() {
            const width = visual.clientWidth;
            const height = visual.clientHeight;
            if (!width || !height) return;

            camera.aspect = width / height;
            camera.position.z = camera.aspect < 0.85 ? 11 : camera.aspect < 1.2 ? 10 : 9.5;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
            render();
        }

        function render() {
            renderer.render(scene, camera);
        }

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frameId;
        function animate(time) {
            const elapsed = time * 0.00035;
            display.rotation.y += (pointer.x * 0.08 - display.rotation.y + -0.16) * 0.025;
            display.rotation.x += (-pointer.y * 0.045 - display.rotation.x + -0.1) * 0.025;
            display.position.y = Math.sin(elapsed) * 0.08;
            halo.rotation.z += 0.0007;
            accentRing.rotation.z -= 0.00045;
            floaters.forEach((mesh, index) => {
                mesh.rotation.x += 0.003 + index * 0.001;
                mesh.rotation.y += 0.004;
                mesh.position.y += Math.sin(elapsed * 2 + index) * 0.0015;
            });
            render();
            frameId = window.requestAnimationFrame(animate);
        }

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(visual);
        resize();
        if (!reduceMotion) frameId = window.requestAnimationFrame(animate);

        window.addEventListener("pagehide", () => {
            if (frameId) window.cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            renderer.dispose();
        }, { once: true });
    } catch (error) {
        console.warn("KICT 3D hero could not be initialized.", error);
    }
}
