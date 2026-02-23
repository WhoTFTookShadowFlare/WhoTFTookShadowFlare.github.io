import * as Core from "/modules/core/module.js";
import * as Navbar from "/modules/navbar/module.js";

export class AchievementGetEvent extends Event {
    static EVENT_NAME = "achievementGet";
    constructor(id) {
        super(AchievementGetEvent.EVENT_NAME);
        this.id = id;
    }
}

class Achievement {
    constructor(name, description, icon) {
        this.name = name;
        this.description = description;
        this.icon = icon;
    }
}

const MAX_VISIBLE_PLAQUES = 3;

const STORAGE_COMPLETED_ACHIEVEMENT = "completedAchievements";

export const ENABLE_LIGHT_THEME = 0;

const ACHIEVEMENTS = [
    new Achievement("My Eyes!", "Turn on light theme", "/modules/achievements/icons/enable_light_theme.svg"),
];

var completedAchievements = [];

var achievementDisplayQueue = [];
var achievementSpawnedPlaques = [];
let achievementPlaqueCount = 0;

export function awardAchievement(id) {
    if(isCompleted(id)) return;
    document.dispatchEvent(new AchievementGetEvent(id));
}

export function isCompleted(id) {
    return id in completedAchievements;
}

export function setupAchievementPlaque(plaque) {
    if(achievementDisplayQueue.length == 0) return;
    if(achievementDisplayQueue[0] == undefined) return;

    plaque.removeAttribute("id");
    plaque.className = "achievementPlaque";
    plaque.setAttribute("achievementID", achievementDisplayQueue[0]);

    plaque.querySelector(".iconSpace").style.setProperty("--icon-path", ACHIEVEMENTS[achievementDisplayQueue[0]].icon);
    plaque.querySelector(".name").innerText = ACHIEVEMENTS[achievementDisplayQueue[0]].name;
    plaque.querySelector(".desc").innerText = ACHIEVEMENTS[achievementDisplayQueue[0]].description;

    achievementDisplayQueue = achievementDisplayQueue.splice(1);
    achievementSpawnedPlaques[achievementSpawnedPlaques.length] = plaque;
    plaque.style.setProperty("--offset-y", achievementSpawnedPlaques.length);

    plaque.onanimationend = (evt) => {
        achievementSpawnedPlaques[0].remove();
        achievementSpawnedPlaques = achievementSpawnedPlaques.splice(1);
        
        for(let idx = 0; idx < achievementSpawnedPlaques.length; idx++) {
            achievementSpawnedPlaques[idx].style.setProperty("--offset-y", idx);
        }

        achievementPlaqueCount -= 1;
        achievementShowPlaque();
    }
}

function achievementShowPlaque() {
    if(achievementDisplayQueue.length == 0) return;
    Core.spawnElementFromFile("/modules/achievements/plaque/plaque.html", document.getElementById("module_achievement_plaqueContainer"));
    achievementPlaqueCount += 1;
}

document.addEventListener(AchievementGetEvent.EVENT_NAME, (evt) => {
    completedAchievements[completedAchievements.length] = evt.id;
    achievementDisplayQueue[achievementDisplayQueue.length] = evt.id;
    if(achievementPlaqueCount < MAX_VISIBLE_PLAQUES) achievementShowPlaque();
});

Navbar.addNavbarEntry("achievements", "/modules/achievements/completed.html", "/modules/achievements/navbar.css", 1);
Core.spawnElementFromFile("/modules/achievements/plaqueContainer.html");

if(window.debug === undefined) window.debug = {};
window.debug.achievements = {
    showPlaque: (ID) => {
        achievementDisplayQueue[achievementDisplayQueue.length] = ID;
        achievementShowPlaque();
    }
};
