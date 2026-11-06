// TechOrbit3D.jsx
import {useEffect, useRef, useState} from "react";
import * as THREE from "three";



// ─── Config ───────────────────────────────────────────────────────────────────

const iconBaseUrl = "../../src/assets/tech_icons";

const ICONS = [
    {src: `${iconBaseUrl}/angular.svg`, label: "Angular", level: "Beginner"},
    {src: `${iconBaseUrl}/arch_linux.svg`, label: "Arch Linux", level: "btw"},
    {src: `${iconBaseUrl}/arduino.svg`, label: "Arduino", level: "Used it primarily in school"},
    {src: `${iconBaseUrl}/bash.svg`, label: "Bash", level: "Expert"},
    {src: `${iconBaseUrl}/cloudflare.svg`, label: "Cloudflare", level: "Protects this page"},
    {src: `${iconBaseUrl}/css3.svg`, label: "CSS", level: "Proficient"},
    {src: `${iconBaseUrl}/docker.svg`, label: "Docker", level: "Intermediate"},
    {src: `${iconBaseUrl}/express.svg`, label: "Express.JS", level: "Advanced"},
    {src: `${iconBaseUrl}/git.svg`, label: "Git", level: "Advanced"},
    {src: `${iconBaseUrl}/graphql.svg`, label: "GraphQL", level: "Intermediate"},
    {src: `${iconBaseUrl}/html5.svg`, label: "HTML", level: "Expert"},
    {src: `${iconBaseUrl}/internet_explorer.svg`, label: "Hey whats this?! :D", level: ""},
    {src: `${iconBaseUrl}/javascript.svg`, label: "Javascript", level: "Expert"},
    {src: `${iconBaseUrl}/kubernetes.svg`, label: "Kubernetes", level: "Beginner"},
    {src: `${iconBaseUrl}/linux.svg`, label: "Linux", level: "Favourite OS"},
    {src: `${iconBaseUrl}/nginx.svg`, label: "NGINX", level: "Expert"},
    {src: `${iconBaseUrl}/npm.svg`, label: "npm", level: "Expert"},
    {src: `${iconBaseUrl}/postgressql.svg`, label: "PostgreSQL", level: "Proficient"},
    {src: `${iconBaseUrl}/postman.svg`, label: "Postman", level: "Expert"},
    {src: `${iconBaseUrl}/python.svg`, label: "Python", level: "Just started, but I already automated stuff with it"},
    {src: `${iconBaseUrl}/raspberrypi.svg`, label: "Raspberry Pi", level: "I built a VPN for our home security camera with it"},
    {src: `${iconBaseUrl}/sqlite.svg`, label: "Sqlite", level: "Expert"},
    {src: `${iconBaseUrl}/tailwind.svg`, label: "Tailwind", level: "Expert"},
    {src: `${iconBaseUrl}/vite.svg`, label: "Vite", level: "Expert"},
    {src: `${iconBaseUrl}/datagrip.svg`, label: "Datagrip", level: "Expert"},
    {src: `${iconBaseUrl}/vscode.svg`, label: "VS Code", level: "Expert"},
    {src: `${iconBaseUrl}/webstorm.svg`, label: "Webstorm", level: "Expert"},
    {src: `${iconBaseUrl}/json.svg`, label: "JSON", level: "Expert"},
    {src: `${iconBaseUrl}/typescript.svg`, label: "TypeScript", level: "Expert"},
    {src: `${iconBaseUrl}/pm2.svg`, label: "PM2", level: "Proficient"},
    {src: `${iconBaseUrl}/goaccess.svg`, label: "Goaccess", level: "Intermediate"},
    {src: `${iconBaseUrl}/nodejs.svg`, label: "Node.js", level: "Expert"},
    {src: `${iconBaseUrl}/gitlab.svg`, label: "Gitlab", level: "Expert"},
    {src: `${iconBaseUrl}/i18next.svg`, label: "i18next", level: "Intermediate"},
];

const PHOTO_URL = "../../src/assets/rafi2_resized.jpg";
const ORBIT_RADIUS = 4;
const ORBIT_SPEED = 0.15;  // radians/sec
let currentSpeed = ORBIT_SPEED;
const ICON_SIZE = 0.55;
const ICON_SIZE_HOVER = 0.78;
let play = true;
let touchStart = {x: 0, y: 0};

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Rasterise an SVG URL → canvas data URL (Three.js can't use SVGs as textures)
function svgToTexture(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            const c = document.createElement("canvas");
            c.width = c.height = 128;
            c.getContext("2d").drawImage(img, 0, 0, 128, 128);
            resolve(new THREE.CanvasTexture(c));
        };
        img.onerror = () => resolve(null);
        img.src = url;
    });
}

// Load a photo and clip it to a circle on a canvas → Three.js texture
function circularPhotoTexture(src) {
    return new Promise((resolve) => {
        const DPR = Math.min(window.devicePixelRatio, 2)
        const WIDTH = 1024;
        const HEIGHT = WIDTH / (16 / 9);
        const RADIUS = 15; // corner radius — increase for rounder, 0 for sharp square
        const canvas = document.createElement("canvas");
        canvas.width = WIDTH;
        canvas.height = HEIGHT
        const ctx = canvas.getContext("2d");

        function draw(img) {
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(0, 0, WIDTH, HEIGHT, RADIUS); // ← the only real change;
            ctx.clip();
            ctx.drawImage(img, 0, 0, WIDTH, HEIGHT);
            ctx.restore();
            // thin border ring
            // ctx.beginPath();
            // ctx.roundRect(0, 0, WIDTH, HEIGHT, RADIUS);
            // ctx.strokeStyle = "rgba(255,255,255,0.25)";
            // ctx.lineWidth = 3;
            // ctx.stroke();
            resolve(new THREE.CanvasTexture(canvas));
        }

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => draw(img);
        img.onerror = () => resolve(null); // fall back gracefully
        img.src = src;
    });
}

function togglePlayAnimation() {
    play = !play;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TechOrbit3D() {
    const mountRef = useRef(null);
    const tooltipRef = useRef(null);

    useEffect(() => {
        const el = mountRef.current;
        const W = el.clientWidth;
        const H = el.clientHeight;

        // Renderer
        const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
        renderer.setSize(W, H);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        el.appendChild(renderer.domElement);

        // Scene & Camera
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
        const isMobile = window.innerWidth < 768;
        let camR = isMobile ? 14 : 9.5;
        let camTheta = 0.3, camPhi = 0.95;

        function updateCamera() {
            camera.position.set(
                camR * Math.sin(camPhi) * Math.sin(camTheta),
                camR * Math.cos(camPhi),
                camR * Math.sin(camPhi) * Math.cos(camTheta)
            );
            camera.lookAt(0, 0, 0);
        }

        updateCamera();

        // Lights
        // scene.add(new THREE.AmbientLight(0xffffff, 0.55));
        // const key = new THREE.DirectionalLight(0xffffff, 0.9);
        // key.position.set(4, 8, 6);
        // scene.add(key);
        // const fill = new THREE.DirectionalLight(0x6688cc, 0.4);
        // fill.position.set(-6, 2, -4);
        // scene.add(fill);

        // Star field
        const starPos = new Float32Array(1800 * 3);
        for (let i = 0; i < starPos.length; i++) starPos[i] = (Math.random() - 0.5) * 80;
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        scene.add(new THREE.Points(
            starGeo,
            new THREE.PointsMaterial({color: 0xffffff, size: 0.1, transparent: true, opacity: 0.8})
        ));

        // Center photo billboard
        circularPhotoTexture(PHOTO_URL).then((tex) => {
            if (!tex) return;
            const sprite = new THREE.Sprite(
                new THREE.SpriteMaterial({map: tex, transparent: true})
            );
            centerSprite = sprite;
            sprite.scale.set(5.3, 3);
            scene.add(sprite);
        });

        // Icon & Center sprites
        const sprites = [];
        let centerSprite = null;
        let orbitAngle = 0;
        let hovered = null;

        async function buildSprites() {
            for (const ic of ICONS) {
                const tex = await svgToTexture(ic.src);
                const mat = tex
                    ? new THREE.SpriteMaterial({map: tex, transparent: true, depthWrite: false})
                    : new THREE.SpriteMaterial({color: 0x8899ff, transparent: true, depthWrite: false});
                const sp = new THREE.Sprite(mat);
                sp.scale.set(ICON_SIZE, ICON_SIZE, ICON_SIZE);
                sp.userData = ic;
                scene.add(sp);
                sprites.push(sp);
            }
        }

        // Raycaster for hover
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        function onMouseMove(e) {
            const rect = el.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / W) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / H) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);

            const iconHits = raycaster.intersectObjects(sprites);
            const centerHits = centerSprite ? raycaster.intersectObject(centerSprite) : [];

            if (iconHits.length) {
                const d = iconHits[0].object.userData;
                hovered = iconHits[0].object;
                if (tooltipRef.current) {
                    tooltipRef.current.innerHTML = `<b>${d.label}</b><br><span style="opacity:0.5">${d.level}</span>`;
                    tooltipRef.current.style.opacity = "1";
                    tooltipRef.current.style.left = e.clientX + 14 + "px";
                    tooltipRef.current.style.top = e.clientY - 30 + "px";
                }
                el.style.cursor = "pointer";
            } else if (centerHits.length) {
                if (tooltipRef.current) {
                    tooltipRef.current.innerHTML = `<b>Me and my dog</b>`;
                    tooltipRef.current.style.opacity = "1";
                    tooltipRef.current.style.left = e.clientX + 14 + "px";
                    tooltipRef.current.style.top = e.clientY - 30 + "px";
                }
                el.style.cursor = "pointer";
            } else {
                hovered = null;
                if (tooltipRef.current) tooltipRef.current.style.opacity = "0";
                el.style.cursor = "grab";
            }
        }

        // Camera drag
        let dragging = false, prev = {x: 0, y: 0};

        const onTouchStart = (e) => {
            dragging = true;
            if (e.touches.length === 2) {
                // store initial pinch distance
                touchStart.pinchDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
            } else {
                touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
        }

        const onTouchMove = (e) => {
            e.preventDefault(); // block all page scroll while touching canvas

            if (e.touches.length === 2) {
                // pinch to zoom
                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                camR = Math.max(5, Math.min(18, camR - (dist - touchStart.pinchDist) * 0.02));
                touchStart.pinchDist = dist;
                updateCamera();
            } else {
                // one finger: full rotation like mouse
                const dx = e.touches[0].clientX - touchStart.x;
                const dy = e.touches[0].clientY - touchStart.y;
                camTheta -= dx * 0.006;
                camPhi = Math.max(0.12, Math.min(Math.PI / 2 - 0.04, camPhi - dy * 0.006));
                touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                updateCamera();
            }
        }

        el.addEventListener("touchstart", onTouchStart, {passive: true});
        el.addEventListener("touchmove", onTouchMove, {passive: false}); // needs to be false to allow preventDefault

        el.addEventListener("touchend", ()=>{
            dragging = false; // make the ring rotate again
        })

        el.addEventListener("mousemove", onMouseMove);
        el.addEventListener("mouseleave", () => {
            hovered = null;
            if (tooltipRef.current) tooltipRef.current.style.opacity = "0";
        });

        el.addEventListener("mousedown", (e) => {
            dragging = true;
            prev = {x: e.clientX, y: e.clientY};
            el.style.cursor = "grabbing";
        });
        window.addEventListener("mouseup", () => {
            dragging = false;
        });
        window.addEventListener("mousemove", (e) => {
            if (!dragging) return;
            camTheta -= (e.clientX - prev.x) * 0.006;
            camPhi = Math.max(0.12, Math.min(Math.PI / 2 - 0.04, camPhi - (e.clientY - prev.y) * 0.006));
            prev = {x: e.clientX, y: e.clientY};
            updateCamera();
        });
        el.addEventListener("wheel", (e) => {
            camR = Math.max(5, Math.min(18, camR + e.deltaY * 0.012));
            updateCamera();
            e.preventDefault();
        }, {passive: false});

        // Animation loop
        const clock = new THREE.Clock();
        let rafId;

        function animate() {
            rafId = requestAnimationFrame(animate);
            const dt = clock.getDelta();

            const targetSpeed = (hovered || dragging) ? 0 : ORBIT_SPEED;
            currentSpeed += (targetSpeed - currentSpeed) * 0.05;

            if (play) orbitAngle += currentSpeed * dt;

            const n = sprites.length;
            sprites.forEach((sp, i) => {
                const phase = orbitAngle + (i / n) * Math.PI * 2;
                sp.position.set(
                    Math.cos(phase) * ORBIT_RADIUS,
                    0,
                    Math.sin(phase) * ORBIT_RADIUS
                );
                const s = sp === hovered ? ICON_SIZE_HOVER : ICON_SIZE;
                sp.scale.set(s, s, s);
            });

            renderer.render(scene, camera);
        }

        buildSprites().then(animate);

        // Resize
        const onResize = () => {
            const w = el.clientWidth, h = el.clientHeight;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", onResize);

        // Cleanup
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", onResize);
            el.removeEventListener("mousemove", onMouseMove);
            el.removeEventListener("touchstart", onTouchStart);
            el.removeEventListener("touchmove", onMouseMove);
            renderer.dispose();
            if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);

        };
    }, []);

    return (
        <>
            <div
                ref={mountRef}
                className={'w-full h-full rounded-xl bg-[#080b14] cursor-grab border-1 lg:border-4 border-gray-500 overflow-hidden'}
                style={{
                    // touchAction: "pan-y"
                }}
            />
            {/*<button className={'bg-amber-50 p-20'} onClick={() => togglePlayAnimation()}>play/stop</button>*/}
            <div
                ref={tooltipRef}
                style={{
                    position: "fixed",
                    background: "rgba(10,12,24,0.85)",
                    backdropFilter: "blur(10px)",
                    border: "0.5px solid rgba(255,255,255,0.12)",
                    borderRadius: 8,
                    padding: "7px 13px",
                    fontSize: 12,
                    color: "#fff",
                    pointerEvents: "none",
                    opacity: 0,
                    transition: "opacity 0.15s",
                    fontFamily: "system-ui, sans-serif",
                    zIndex: 999,
                }}
            />
        </>
    );
}