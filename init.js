import * as Core from "/modules/core/module.js";

function loadModule(moduleName) {
    let script = document.createElement("script");
    script.type = "module";
    script.src = `/modules/${moduleName}/module.js`;
    script.id = `module_${moduleName}`;
    document.head.appendChild(script);
};

const MODULES = [ "core", "settings", "achievements" ];
MODULES.forEach((mod) => {
    loadModule(mod);
});

Core.gotoPage("/pages/home.html");
document.getElementById("siteInit").remove();
