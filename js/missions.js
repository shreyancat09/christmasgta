export class MissionManager {

    constructor() {

        this.missions = [

            {
                id: 1,
                name: "Gift Collector",
                description:
                    "Collect 5 presents around MerryTown.",
                target: 5,
                completed: false
            },

            {
                id: 2,
                name: "Holiday Helper",
                description:
                    "Collect 15 presents around MerryTown.",
                target: 15,
                completed: false
            },

            {
                id: 3,
                name: "Christmas Hero",
                description:
                    "Collect 30 presents around MerryTown.",
                target: 30,
                completed: false
            }

        ];

        this.currentMission = 0;
    }

    getCurrentMission() {

        return this.missions[
            this.currentMission
        ];
    }

    update(gameState) {

        const mission =
            this.getCurrentMission();

        if (!mission) {

            gameState.currentMission =
                "All missions completed!";

            return;
        }

        gameState.currentMission =
            `${mission.description}
            (${gameState.giftsCollected}/${mission.target})`;

        if (
            gameState.giftsCollected >=
            mission.target
        ) {

            mission.completed = true;

            gameState.cheer += 100;

            this.currentMission++;

            const nextMission =
                this.getCurrentMission();

            if (
                nextMission
            ) {

                gameState.currentMission =
                    nextMission.description;
            }
            else {

                gameState.currentMission =
                    "Christmas Saved!";
            }
        }
    }

}
