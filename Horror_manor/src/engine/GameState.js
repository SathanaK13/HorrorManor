
export const GameState = {
    currentLevel: 1,
    maxLevel: 30,
    timer: 600,
    timerActive: false,
    inventory: [],
    evidenceLog: [],
    objectives: [],
    flashlightBattery: 100,
    flashlightOn: true,
    isCrouching: false,
    playerHP: 100,
    gameEnded: false,

    resetLevelState() {
        this.timer = 600;
        this.timerActive = true;
        this.inventory = [];
        this.evidenceLog = [];
        this.objectives = ["Explore the manor and gather initial clues."];
        this.flashlightBattery = 100;
        this.playerHP = 100;
        this.gameEnded = false;
    },

    addEvidence(title, desc) {
        this.evidenceLog.push({ title, desc });
    },

    setObjective(text) {
        this.objectives = [text];
        const objEl = document.getElementById('objective');
        if (objEl) objEl.innerText = `Objective: ${text}`;
    }
};

