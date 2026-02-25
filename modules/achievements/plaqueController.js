import * as Achievements from "/modules/achievements/module.js";

const PLAQUE_CONTROLLER = document.getElementById("module_achievement_plaqueContainer");
const TEMPLATE_PLAQUE = document.getElementById("templatePlaque");

document.addEventListener(Achievements.AchievementGetEvent.EVENT_NAME, (evt) => {
    let plaque = TEMPLATE_PLAQUE.cloneNode(true).content.cloneNode(true).querySelector("*");
    PLAQUE_CONTROLLER.appendChild(plaque);

    const achievement = Achievements.getAchievementDetails(evt.id);

    plaque.removeAttribute("id");
    plaque.setAttribute("class", "achievementPlaque");

    const plaqueIcon = plaque.querySelector(".achievementIcon");
    const plaqueName = plaque.querySelector(".achievementName");
    const plaqueDesc = plaque.querySelector(".achievementDescription");

    plaqueIcon.style.setProperty("background-image", `url(${achievement.icon})`);
    plaqueName.innerText = achievement.name;
    plaqueDesc.innerText = achievement.description;

    plaque.addEventListener("animationend", (evt) => {
        plaque.remove();
    });
});
