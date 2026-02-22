import * as Core from "/modules/core/module.js";
import * as Config from "/modules/settings/module.js";

Core.setTitle("Settings");

const BTN_SAVE = document.getElementById("save");
BTN_SAVE.onclick = (evt) => Config.saveSettings();

const CFG_GFX_THEME = document.getElementById("gfx_theme");
CFG_GFX_THEME.value = Config.getTheme();
CFG_GFX_THEME.onchange = (evt) => Config.setSetting(Config.Options.Theme, evt.target.value);

const CFG_GFX_UISCALE = document.getElementById("gfx_uiscale");
CFG_GFX_UISCALE.value = Config.getUIScale();
CFG_GFX_UISCALE.onchange = (evt) => Config.setSetting(Config.Options.UIScale, evt.target.value);