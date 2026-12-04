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
