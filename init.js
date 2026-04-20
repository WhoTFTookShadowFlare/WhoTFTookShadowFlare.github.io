import * as Core from "/modules/core/module.js";

function loadModule(moduleName) {
    let script = document.createElement("script");
    script.type = "module";
    script.src = `/modules/${moduleName}/module.js`;
    script.id = `module_${moduleName}`;
    document.head.appendChild(script);
};

const MODULES = [
    "core",
    "navbar",
    "settings",
    // "achievements"
];
MODULES.forEach((mod) => {
    loadModule(mod);
});

let goingTo = "/pages/home/home.html";

const url = new URL(window.location.toString());
for(const [key, value] of url.searchParams) {
    if(key == "goto") goingTo = value;
}

Core.gotoPage(goingTo);
document.getElementById("siteInit").remove();
