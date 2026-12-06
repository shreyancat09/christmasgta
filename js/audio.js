export class AudioManager {

    constructor(camera) {

        this.camera = camera;

        this.musicEnabled = false;

        this.sfxEnabled = true;
    }

    playBackgroundMusic() {

        console.log(
            "Background music started"
        );

    }

    stopBackgroundMusic() {

        console.log(
            "Background music stopped"
        );

    }

    playGiftCollect() {

        console.log(
            "Gift collected"
        );

    }

    playMissionComplete() {

        console.log(
            "Mission complete"
        );

    }

    toggleMusic() {

        this.musicEnabled =
            !this.musicEnabled;

        console.log(
            "Music:",
            this.musicEnabled
        );

    }

}
