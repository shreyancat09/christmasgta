import * as THREE from "three";

export class Player {

    constructor(scene) {

        this.scene = scene;

        // =========================
        // Movement
        // =========================

        this.walkSpeed = 0.20;
        this.runSpeed = 0.35;

        this.currentSpeed =
            this.walkSpeed;

        // =========================
        // State
        // =========================

        this.inVehicle = false;

        this.score = 0;

        // =========================
        // Input
        // =========================

        this.keys = {};

        window.addEventListener(
            "keydown",
            (event) => {

                this.keys[
                    event.key.toLowerCase()
                ] = true;

            }
        );

        window.addEventListener(
            "keyup",
            (event) => {

                this.keys[
                    event.key.toLowerCase()
                ] = false;

            }
        );

        // =========================
        // Player Model
        // =========================

        const bodyGeometry =
            new THREE.BoxGeometry(
                2,
                3,
                2
            );

        const bodyMaterial =
            new THREE.MeshStandardMaterial({
                color: 0xd62828
            });

        this.mesh =
            new THREE.Mesh(
                bodyGeometry,
                bodyMaterial
            );

        this.mesh.position.set(
            0,
            1.5,
            0
        );

        this.mesh.castShadow = true;

        scene.add(this.mesh);

        // =========================
        // Direction
        // =========================

        this.direction =
            new THREE.Vector3();

    }

    update() {

        if (this.inVehicle) {
            return;
        }

        this.currentSpeed =
            this.keys["shift"]
            ? this.runSpeed
            : this.walkSpeed;

        this.direction.set(
            0,
            0,
            0
        );

        if (this.keys["w"]) {
            this.direction.z -= 1;
        }

        if (this.keys["s"]) {
            this.direction.z += 1;
        }

        if (this.keys["a"]) {
            this.direction.x -= 1;
        }

        if (this.keys["d"]) {
            this.direction.x += 1;
        }

        if (
            this.direction.length() > 0
        ) {

            this.direction.normalize();

            this.mesh.position.add(
                this.direction.clone().multiplyScalar(
                    this.currentSpeed
                )
            );

            const angle =
                Math.atan2(
                    this.direction.x,
                    this.direction.z
                );

            this.mesh.rotation.y =
                angle;
        }

        this.limitMapBounds();

    }

    limitMapBounds() {

        const limit = 95;

        this.mesh.position.x =
            Math.max(
                -limit,
                Math.min(
                    limit,
                    this.mesh.position.x
                )
            );

        this.mesh.position.z =
            Math.max(
                -limit,
                Math.min(
                    limit,
                    this.mesh.position.z
                )
            );

    }

    enterVehicle() {

        this.inVehicle = true;

        this.mesh.visible = false;

    }

    exitVehicle(position) {

        this.inVehicle = false;

        this.mesh.visible = true;

        this.mesh.position.copy(
            position
        );

    }

    getPosition() {

        return this.mesh.position;

    }

    getMesh() {

        return this.mesh;

    }

    addScore(amount) {

        this.score += amount;

    }

    getScore() {

        return this.score;

    }

}
