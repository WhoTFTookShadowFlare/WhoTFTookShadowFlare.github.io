import * as Settings from "/modules/settings/module.js";
import * as Achievements from "/modules/achievements/module.js";

var goingLightTheme = Settings.getTheme() == Settings.Theme.LIGHT;

var themeChangeAnimation = document.getElementById("themeAnimationHandler");
var themeChangeScript = document.getElementById("scriptThemeChanged");

themeChangeAnimation.style.animationDirection = goingLightTheme ? "normal" : "reverse";
themeChangeAnimation.onanimationend = (event) => {
    themeChangeAnimation.remove();
    themeChangeScript.remove();
    if(goingLightTheme) Achievements.awardAchievement(Achievements.ACHIEVEMENT_ENABLE_LIGHT_THEME);

    if(!goingLightTheme) {
        document.body.style.setProperty("--bg-current", "var(--bg-dark)");
        document.body.style.setProperty("--text-current", "var(--text-dark)");
    }
}

if(goingLightTheme) {
    document.body.style.setProperty("--bg-current", "var(--bg-light)");
    document.body.style.setProperty("--text-current", "var(--text-light)");
}

themeChangeAnimation.removeAttribute("hidden");
