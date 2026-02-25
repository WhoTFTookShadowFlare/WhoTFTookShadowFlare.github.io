import * as Core from "/modules/core/module.js";
import * as Navbar from "/modules/navbar/module.js";

export class AchievementGetEvent extends Event {
    static EVENT_NAME = "achievementGet";
    #debug;
    #id;
    constructor(id, debug = false) {
        super(AchievementGetEvent.EVENT_NAME);
        this.#id = id;
        this.#debug = debug;
    }

    get id() {
        return this.#id;
    }

    get debug() {
        return this.#debug;
    }
}

export class Achievement {
    #name;
    #description;
    #icon;

    constructor(name, description, icon) {
        this.#name = name;
        this.#description = description;
        this.#icon = icon;
    }

    get name() {
        return this.#name;
    }

    get description() {
        return this.#description;
    }

    get icon() {
        return this.#icon;
    }
}

const STORAGE_COMPLETED_ACHIEVEMENT = "completedAchievements";

export const ENABLE_LIGHT_THEME = 0;

const ACHIEVEMENTS = [
    new Achievement("My Eyes!", "Turn on light theme", "/modules/achievements/icons/enable_light_theme.svg"),
];

var completedAchievements = [];
if(localStorage.getItem(STORAGE_COMPLETED_ACHIEVEMENT) !== null) {
    completedAchievements = JSON.parse(localStorage.getItem(STORAGE_COMPLETED_ACHIEVEMENT));
}

export function getAchievementDetails(id) {
    return ACHIEVEMENTS[id];
}

export function awardAchievement(id) {
    if(isCompleted(id)) return;
    document.dispatchEvent(new AchievementGetEvent(id));
}

export function isCompleted(id) {
    return id in completedAchievements;
}

document.addEventListener(AchievementGetEvent.EVENT_NAME, (evt) => {
    if(!evt.debug) {
        completedAchievements[completedAchievements.length] = evt.id;
        Core.saveData();
    }
});

document.addEventListener(Core.SaveDataEvent.EVENT_NAME, (evt) => {
    localStorage.setItem(STORAGE_COMPLETED_ACHIEVEMENT, JSON.stringify(completedAchievements));
    console.log("SAVED ACHIEVEMENT DATA");
});

Navbar.addNavbarEntry(new Navbar.NavbarEntry("achievements", "/modules/achievements/completed.html"), "/modules/achievements/navbar.css", 1);
Core.spawnElementFromFile("/modules/achievements/plaqueContainer.html", document.documentElement);

if(window.debug === undefined) window.debug = {};
window.debug.achievements = {
    awardAchievement: (id) => {
        document.dispatchEvent(new AchievementGetEvent(id, true));
    }
};
