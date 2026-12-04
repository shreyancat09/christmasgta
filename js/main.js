import * as THREE from "three";

// --------------------
// Scene Setup
// --------------------

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb8e6ff);

// --------------------
// Camera
// --------------------

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 8, 12);

// --------------------
// Renderer
// --------------------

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

// --------------------
// Lighting
// --------------------

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.2
);

scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(
    0xffffff,
    1.5
);

sunLight.position.set(
    20,
    30,
    20
);

scene.add(sunLight);

// --------------------
// Ground
// --------------------

const groundGeometry = new THREE.PlaneGeometry(
    200,
    200
);

const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff
});

const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);

// --------------------
// Roads
// --------------------

function createRoad(x, z, width, length) {

    const road = new THREE.Mesh(
        new THREE.BoxGeometry(width, 0.1, length),
        new THREE.MeshStandardMaterial({
            color: 0x444444
        })
    );

    road.position.set(x, 0.05, z);

    scene.add(road);
}

createRoad(0, 0, 8, 100);
createRoad(0, 0, 100, 8);

// --------------------
// Houses
// --------------------

function createHouse(x, z) {

    const house = new THREE.Mesh(
        new THREE.BoxGeometry(6, 5, 6),
        new THREE.MeshStandardMaterial({
            color: Math.random() * 0xffffff
        })
    );

    house.position.set(x, 2.5, z);

    scene.add(house);
}

for (let i = -30; i <= 30; i += 15) {

    createHouse(i, 18);
    createHouse(i, -18);
}

// --------------------
// Christmas Tree
// --------------------

const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 3),
    new THREE.MeshStandardMaterial({
        color: 0x6b4423
    })
);

trunk.position.set(0, 1.5, -30);

scene.add(trunk);

const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(4, 10, 8),
    new THREE.MeshStandardMaterial({
        color: 0x0f8f3f
    })
);

leaves.position.set(0, 8, -30);

scene.add(leaves);

// --------------------
// Player
// --------------------

const player = new THREE.Mesh(
    new THREE.BoxGeometry(2, 3, 2),
    new THREE.MeshStandardMaterial({
        color: 0xff0000
    })
);

player.position.y = 1.5;

scene.add(player);

// --------------------
// Input
// --------------------

const keys = {};

window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});

// --------------------
// Gifts
// --------------------

const gifts = [];

function createGift() {

    const gift = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshStandardMaterial({
            color: 0xffd700
        })
    );

    gift.position.set(
        (Math.random() - 0.5) * 100,
        0.5,
        (Math.random() - 0.5) * 100
    );

    gifts.push(gift);

    scene.add(gift);
}

for (let i = 0; i < 20; i++) {
    createGift();
}

// --------------------
// Score
// --------------------

let cheer = 0;
let collectedGifts = 0;

const cheerElement =
    document.getElementById("cheer");

const giftElement =
    document.getElementById("gifts");
