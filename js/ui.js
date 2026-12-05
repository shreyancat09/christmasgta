export class UIManager {
 
constructor() {
 
this.cheerElement =
document.getElementById(
"cheer"
);
 
this.giftsElement =
document.getElementById(
"gifts"
);
 
this.levelElement =
document.getElementById(
"level"
);
 
this.missionElement =
document.getElementById(
"missionText"
);
 
this.lastCheer = -1;
this.lastGifts = -1;
this.lastLevel = -1;
this.lastMission = "";
}
 
update(gameState) {
 
if (
gameState.cheer !==
this.lastCheer
) {
 
this.cheerElement.textContent =
gameState.cheer;
 
this.lastCheer =
gameState.cheer;
}
 
if (
gameState.giftsCollected !==
this.lastGifts
) {
 
this.giftsElement.textContent =
gameState.giftsCollected;
 
this.lastGifts =
gameState.giftsCollected;
}
 
if (
gameState.currentLevel !==
this.lastLevel
) {
 
this.levelElement.textContent =
gameState.currentLevel;
 
this.lastLevel =
gameState.currentLevel;
}
 
if (
gameState.currentMission !==
this.lastMission
) {
 
this.missionElement.textContent =
gameState.currentMission;
 
this.lastMission =
gameState.currentMission;
}
}
 
}
