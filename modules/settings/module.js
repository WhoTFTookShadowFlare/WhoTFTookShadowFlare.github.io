import * as Core from "/modules/core/module.js";
import * as Navbar from "/modules/navbar/module.js";

export class OptionChangedEvent extends Event {
    static EVENT_NAME = "optionChanged";

    constructor(option, value) {
        super(OptionChangedEvent.EVENT_NAME);
        this.option = option;
        this.value = value;
    }
}

export const Options = {
    Theme: "theme",
    UIScale: "ui-scale"
};

export const Theme = {
    DARK: 0,
    LIGHT: 1
};

const STORAGE_KEY_SETTINGS = "settings";

var settings = localStorage.getItem(STORAGE_KEY_SETTINGS);
if(settings === null) settings = {};
else settings = JSON.parse(settings);

if(getTheme() == Theme.LIGHT) {
    document.body.style.setProperty("--bg-current", "--bg-light");
    document.body.style.setProperty("--text-current", "--text-light");
}

export function saveSettings() {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
}

export function getSettingOrDefault(option, value) {
    if(option in settings) {
        return settings[option];
    } 
    return value;
}

export function setSetting(option, value) {
    settings[option] = value;
    document.dispatchEvent(new OptionChangedEvent(option, value));
}

// Pre-made getters for each setting
export function getTheme() { return getSettingOrDefault(Options.Theme, Theme.DARK); }
export function getUIScale() { return getSettingOrDefault(Options.UIScale, 1.0); }

document.addEventListener(OptionChangedEvent.EVENT_NAME, (event) => {
    switch(event.option) {
        case Options.Theme:
            Core.spawnElementFromFile("/modules/settings/theme/changed.html");
            break;
        case Options.UIScale:
            document.body.style.setProperty("--ui-scale", event.value);
            break;
        default:
    }
});

Navbar.addNavbarEntry(new Navbar.NavbarEntry("settings", "/modules/settings/configPage.html"), "/modules/settings/navbar.css", 9999);
