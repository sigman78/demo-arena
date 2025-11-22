import * as THREE from "three";
import { ModPlayer } from "./lib/player.js";
import { createParticleScene } from "./particles.js";

const { scene, camera, points } = createParticleScene();

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const player = new ModPlayer(new AudioContext());
await player.load(
    "https://markuskaarlonen.com/wp-content/uploads/2017/04/space-debris.mod"
);

const container = document.getElementById("container");

let animating = false;

window.addEventListener("click", () => {
    if (animating) return;
    animating = true;
    player.play();
    container.style.display = "none";
    animate();
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const positions = points.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= 50 * delta;
        if (positions[i + 1] < -500) {
            positions[i + 1] = 500;
        }
    }
    points.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
}
