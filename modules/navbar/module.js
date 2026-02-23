import * as Core from "/modules/core/module.js"

const NAVBAR_ID_PREFIX = "navbar_";
export const POSITION_DONT_CARE = 0;

export function addNavbarEntry(IDSuffix, leadsTo, stylesheetPath, atIndex = POSITION_DONT_CARE) {
    let entry = NAVBAR_ENTRY_TEMPLATE.cloneNode(true).content.cloneNode(true).querySelector("*");
    let placementBefore = null;
    if(atIndex < 0) placementBefore = NAVBAR.childNodes[NAVBAR.childNodes.length + atIndex];
    else if(atIndex > 0) placementBefore = NAVBAR.childNodes[atIndex + 1];

    entry.id = `${NAVBAR_ID_PREFIX}${IDSuffix}`;

    entry.addEventListener("click", (evt) => Core.gotoPage(leadsTo));

    let css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = stylesheetPath;
    NAVBAR.parentNode.appendChild(css);

    NAVBAR.insertBefore(entry, placementBefore);
    return entry;
}

export function getNavbarEntry(IDSuffix) {
    return document.getElementById(`${NAVBAR_ID_PREFIX}${IDSuffix}`);
}

await Core.spawnElementFromFile("/modules/navbar/navbar.html");
const NAVBAR = document.getElementById("navbar");
const NAVBAR_ENTRY_TEMPLATE = document.getElementById("template_navbar_button");

NAVBAR.parentElement.insertBefore(NAVBAR, NAVBAR.parentElement.firstChild);

addNavbarEntry("home", "/pages/home/home.html", "/pages/home/navbar.css");
