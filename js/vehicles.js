import * as THREE from "three";

export class VehicleManager {

    constructor(scene) {

        this.scene = scene;

        this.vehicles = [];

        this.activeVehicle = null;

        this.fPressed = false;

        this.createSleigh(
            15,
            1,
            15
        );

        this.createSleigh(
            -20,
            1,
            -15
        );

        window.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key.toLowerCase() ===
                    "f"
                ) {
                    this.fPressed = true;
                }

            }
        );

        window.addEventListener(
            "keyup",
            (event) => {

                if (
                    event.key.toLowerCase() ===
                    "f"
                ) {
                    this.fPressed = false;
                }

            }
        );
    }

    createSleigh(x, y, z) {

        const sleigh =
            new THREE.Group();

        const body =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    4,
                    1,
                    2
                ),
                new THREE.MeshStandardMaterial({
                    color: 0xbb2222
                })
            );

        body.position.y = 1;

        sleigh.add(body);

        const seat =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    1.8,
                    1,
                    1.5
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x8b4513
                })
            );

        seat.position.set(
            -0.8,
            2,
            0
        );

        sleigh.add(seat);

        sleigh.position.set(
            x,
            y,
            z
        );

        sleigh.userData.isVehicle =
            true;

        sleigh.userData.speed =
            0.45;

        sleigh.userData.driver =
            null;

        this.scene.add(
            sleigh
        );

        this.vehicles.push(
            sleigh
        );
    }

    
