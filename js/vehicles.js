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

    enterVehicle(
        vehicle,
        player
    ) {

        this.activeVehicle =
            vehicle;

        vehicle.userData.driver =
            player;

        player.enterVehicle();
    }

    exitVehicle(
        player
    ) {

        if (
            !this.activeVehicle
        ) {
            return;
        }

        const exitPosition =
            this.activeVehicle.position.clone();

        exitPosition.x += 4;

        player.exitVehicle(
            exitPosition
        );

        this.activeVehicle.userData.driver =
            null;

        this.activeVehicle = null;
    }

    handleVehicleEntry(
        player
    ) {

        if (
            !this.fPressed
        ) {
            return;
        }

        if (
            this.activeVehicle
        ) {

            this.exitVehicle(
                player
            );

            this.fPressed =
                false;

            return;
        }

        const playerPos =
            player.getPosition();

        this.vehicles.forEach(
            (vehicle) => {

                const distance =
                    playerPos.distanceTo(
                        vehicle.position
                    );

                if (
                    distance < 5
                ) {

                    this.enterVehicle(
                        vehicle,
                        player
                    );
                }

            }
        );

        this.fPressed =
            false;
    }

    driveVehicle() {

        if (
            !this.activeVehicle
        ) {
            return;
        }

        const keys =
            this.activeVehicle
                .userData
                .driver
                .keys;

        const speed =
            this.activeVehicle
                .userData
                .speed;

        if (
            keys["w"]
        ) {

            this.activeVehicle.position.z -=
                speed;
        }

        if (
            keys["s"]
        ) {

            this.activeVehicle.position.z +=
                speed;
        }

        if (
            keys["a"]
        ) {

            this.activeVehicle.position.x -=
                speed;
        }

        if (
            keys["d"]
        ) {

            this.activeVehicle.position.x +=
                speed;
        }
    }

    update(player) {

        this.handleVehicleEntry(
            player
        );

        this.driveVehicle();
    }
}
