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
