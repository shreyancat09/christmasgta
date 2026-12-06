import * as THREE from "three";

import { Player } from "./player.js";
import { World } from "./map.js";
import { CollectibleManager } from "./collectibles.js";
import { VehicleManager } from "./vehicles.js";
import { MissionManager } from "./missions.js";
import { UIManager } from "./ui.js";
import { AudioManager } from "./audio.js";

console.log("GTA Christmas Edition Loading...");

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb8e6ff);

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    2000
);

camera.position.set(0, 8, 12);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.shadowMap.enabled = true;

document.body.appendChild(
    renderer.domElement
);

// Lighting
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.2
);

scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(
    0xffffff,
    1.8
);

sunLight.position.set(
    20,
    40,
    20
);

sunLight.castShadow = true;

scene.add(sunLight);

// Game Systems
const world = new World(scene);

const player = new Player(scene);

const collectibles =
    new CollectibleManager(scene);

const vehicles =
    new VehicleManager(scene);

const missions =
    new MissionManager();

const ui =
    new UIManager();

const audio =
    new AudioManager(camera);

// Game State
const gameState = {
    cheer: 0,
    giftsCollected: 0,
    currentLevel: 1,
    currentMission:
        "Collect 5 missing presents.",
    paused: false
};

// Window Resize
window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);

// Camera Follow
function updateCamera() {

    const playerPos =
        player.getPosition();

    camera.position.x =
        playerPos.x;

    camera.position.y =
        playerPos.y + 8;

    camera.position.z =
        playerPos.z + 12;

    camera.lookAt(
        playerPos.x,
        playerPos.y,
        playerPos.z
    );
}

// Update Systems
function update() {

    player.update();

    collectibles.update(
        player,
        gameState
    );

    vehicles.update(
        player
    );

    missions.update(
        gameState
    );

    ui.update(
        gameState
    );

    world.update();
}

// Main Game Loop
function animate() {

    requestAnimationFrame(
        animate
    );

    if (!gameState.paused) {

        update();

        updateCamera();
    }

    renderer.render(
        scene,
        camera
    );
}

animate();

// Debug Access
window.game = {
    scene,
    camera,
    renderer,
    player,
    world,
    collectibles,
    vehicles,
    missions,
    ui,
    audio,
    gameState
};

console.log(
    "GTA Christmas Edition Loaded"
);
