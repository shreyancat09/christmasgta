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
