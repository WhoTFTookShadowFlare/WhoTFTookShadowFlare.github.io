import { addNavbarElement } from "/modules/core/module.js";

export class OptionChangedEvent extends Event {
    static EVENT_NAME = "optionChanged";

    constructor(option, value) {
        super(OptionChangedEvent.EVENT_NAME);
        this.option = option;
        this.value = value;
    }
}

export const Options = {
    Theme: "Theme"
};

export const Theme = {
    DARK: 0,
    LIGHT: 1
};

var settings = {}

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

document.addEventListener(OptionChangedEvent.EVENT_NAME, (event) => {
    switch(event.option) {
        case Options.Theme:
            spawnElementFromFile("/modules/settings/theme/changed.html");
        default:
    }
});

addNavbarElement("settings", "/modules/settings/configPage.html");
