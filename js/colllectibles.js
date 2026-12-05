import * as THREE from "three";

export class CollectibleManager {

    constructor(scene) {

        this.scene = scene;

        this.collectibles = [];

        this.totalCollectibles = 50;

        this.spawnCollectibles();
    }
