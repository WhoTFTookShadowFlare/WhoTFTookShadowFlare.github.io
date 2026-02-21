var goingLightTheme = getTheme() == Theme.LIGHT;

var themeChangeAnimation = document.getElementById("themeAnimationHandler");
var themeChangeScript = document.currentScript;

themeChangeAnimation.style.animationDirection = goingLightTheme ? "normal" : "reverse";
themeChangeAnimation.onanimationend = (event) => {
    themeChangeAnimation.remove();
    themeChangeScript.remove();
    if(goingLightTheme) awardAchievement(ACHIEVEMENT_ENABLE_LIGHT_THEME);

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
