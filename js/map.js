import * as THREE from "three";

export class World {

    constructor(scene) {

        this.scene = scene;

        this.createGround();

        this.createRoads();

        this.createFestivalSquare();

        this.createChristmasTree();

        this.createTown();

        this.createForest();

        this.createLake();

        this.createSnowmen();

        this.createBoundaries();
    }

    createGround() {

        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(
                200,
                200
            ),
            new THREE.MeshStandardMaterial({
                color: 0xf5f5f5
            })
        );

        ground.rotation.x =
            -Math.PI / 2;

        ground.receiveShadow = true;

        this.scene.add(ground);
    }

    createRoads() {

        const roadMaterial =
            new THREE.MeshStandardMaterial({
                color: 0x444444
            });

        const mainRoad =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    12,
                    0.1,
                    180
                ),
                roadMaterial
            );

        mainRoad.position.y = 0.05;

        this.scene.add(mainRoad);

        const crossRoad =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    180,
                    0.1,
                    12
                ),
                roadMaterial
            );

        crossRoad.position.y = 0.05;

        this.scene.add(crossRoad);
    }

    createFestivalSquare() {

        const square =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    35,
                    0.2,
                    35
                ),
                new THREE.MeshStandardMaterial({
                    color: 0xd4d4d4
                })
            );

        square.position.set(
            0,
            0.1,
            0
        );

        this.scene.add(square);
    }

    createChristmasTree() {

        const trunk =
            new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.8,
                    0.8,
                    4
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x6b4423
                })
            );

        trunk.position.set(
            0,
            2,
            0
        );

        this.scene.add(trunk);

        for (let i = 0; i < 3; i++) {

            const leaves =
                new THREE.Mesh(
                    new THREE.ConeGeometry(
                        6 - i,
                        6,
                        8
                    ),
                    new THREE.MeshStandardMaterial({
                        color: 0x117733
                    })
                );

            leaves.position.set(
                0,
                5 + (i * 2.5),
                0
            );

            this.scene.add(leaves);
        }
    }

    createHouse(x, z) {

        const colors = [
            0xd62828,
            0x2a9d8f,
            0xe9c46a,
            0x457b9d,
            0xc1121f
        ];

        const body =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    8,
                    6,
                    8
                ),
                new THREE.MeshStandardMaterial({
                    color:
                    colors[
                        Math.floor(
                            Math.random() *
                            colors.length
                        )
                    ]
                })
            );

        body.position.set(
            x,
            3,
            z
        );

        this.scene.add(body);

        const roof =
            new THREE.Mesh(
                new THREE.ConeGeometry(
                    7,
                    4,
                    4
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x8b0000
                })
            );

        roof.rotation.y =
            Math.PI / 4;

        roof.position.set(
            x,
            8,
            z
        );

        this.scene.add(roof);
    }

    createTown() {

        for (
            let x = -60;
            x <= 60;
            x += 20
        ) {

            this.createHouse(
                x,
                25
            );

            this.createHouse(
                x,
                -25
            );
        }
    }

    createTree(x, z) {

        const trunk =
            new THREE.Mesh(
                new THREE.CylinderGeometry(
                    0.3,
                    0.3,
                    2
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x6b4423
                })
            );

        trunk.position.set(
            x,
            1,
            z
        );

        this.scene.add(trunk);

        const leaves =
            new THREE.Mesh(
                new THREE.ConeGeometry(
                    2,
                    5,
                    8
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x0f8f3f
                })
            );

        leaves.position.set(
            x,
            4,
            z
        );

        this.scene.add(leaves);
    }

    createForest() {

        for (
            let i = 0;
            i < 60;
            i++
        ) {

            const x =
                Math.random() * 180 - 90;

            const z =
                Math.random() * 180 - 90;

            if (
                Math.abs(x) < 30 &&
                Math.abs(z) < 30
            ) {
                continue;
            }

            this.createTree(
                x,
                z
            );
        }
    }

    createLake() {

        const lake =
            new THREE.Mesh(
                new THREE.CircleGeometry(
                    15,
                    32
                ),
                new THREE.MeshStandardMaterial({
                    color: 0x87ceeb
                })
            );

        lake.rotation.x =
            -Math.PI / 2;

        lake.position.set(
            55,
            0.02,
            55
        );

        this.scene.add(lake);
    }

    createSnowmen() {

        const locations = [

            { x: 20, z: 20 },
            { x: -20, z: 20 },
            { x: 20, z: -20 },
            { x: -20, z: -20 }

        ];

        locations.forEach(
            (location) => {

                const base =
                    new THREE.Mesh(
                        new THREE.SphereGeometry(
                            1.2,
                            16,
                            16
                        ),
                        new THREE.MeshStandardMaterial({
                            color: 0xffffff
                        })
                    );

                base.position.set(
                    location.x,
                    1.2,
                    location.z
                );

                this.scene.add(base);

                const head =
                    new THREE.Mesh(
                        new THREE.SphereGeometry(
                            0.8,
                            16,
                            16
                        ),
                        new THREE.MeshStandardMaterial({
                            color: 0xffffff
                        })
                    );

                head.position.set(
                    location.x,
                    3,
                    location.z
                );

                this.scene.add(head);
            }
        );
    }

    createBoundaries() {

        const wallMaterial =
            new THREE.MeshStandardMaterial({
                color: 0xcccccc
            });

        const northWall =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    200,
                    8,
                    2
                ),
                wallMaterial
            );

        northWall.position.set(
            0,
            4,
            -100
        );

        const southWall =
            northWall.clone();

        southWall.position.z = 100;

        const eastWall =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    2,
                    8,
                    200
                ),
                wallMaterial
            );

        eastWall.position.set(
            100,
            4,
            0
        );

        const westWall =
            eastWall.clone();

        westWall.position.x = -100;

        this.scene.add(
            northWall,
            southWall,
            eastWall,
            westWall
        );
    }

    update() {

        // reserved for future
        // snow particles
        // NPC updates
        // decorations
        // weather

    }

}
