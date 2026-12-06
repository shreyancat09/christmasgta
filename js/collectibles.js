import * as THREE from "three";

export class CollectibleManager {

    constructor(scene) {

        this.scene = scene;

        this.collectibles = [];

        this.totalCollectibles = 50;

        this.spawnCollectibles();
    }

    spawnCollectibles() {

        for (
            let i = 0;
            i < this.totalCollectibles;
            i++
        ) {

            const gift =
                this.createGift();

            gift.position.set(
                (Math.random() * 160) - 80,
                1,
                (Math.random() * 160) - 80
            );

            this.scene.add(gift);

            this.collectibles.push(
                gift
            );
        }
    }

    createGift() {

        const giftGroup =
            new THREE.Group();

        const colors = [
            0xff0000,
            0x00ff00,
            0x0066ff,
            0xffd700,
            0xff66cc
        ];

        const box =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    1.2,
                    1.2,
                    1.2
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

        const ribbon =
            new THREE.Mesh(
                new THREE.BoxGeometry(
                    0.2,
                    1.4,
                    1.4
                ),
                new THREE.MeshStandardMaterial({
                    color: 0xffffff
                })
            );

        giftGroup.add(box);
        giftGroup.add(ribbon);

        giftGroup.userData.collected =
            false;

        return giftGroup;
    }

    collectGift(
        gift,
        gameState
    ) {

        gift.visible = false;

        gift.userData.collected =
            true;

        gameState.giftsCollected++;

        gameState.cheer += 10;

        if (
            gameState.giftsCollected %
            10 ===
            0
        ) {

            gameState.currentLevel++;
        }
    }

    update(
        player,
        gameState
    ) {

        const playerPos =
            player.getPosition();

        this.collectibles.forEach(
            (gift) => {

                if (
                    gift.userData.collected
                ) {
                    return;
                }

                gift.rotation.y += 0.03;

                gift.position.y =
                    1 +
                    Math.sin(
                        Date.now() *
                        0.003
                    ) *
                    0.2;

                const distance =
                    playerPos.distanceTo(
                        gift.position
                    );

                if (
                    distance < 2
                ) {

                    this.collectGift(
                        gift,
                        gameState
                    );
                }

            }
        );
    }

}
