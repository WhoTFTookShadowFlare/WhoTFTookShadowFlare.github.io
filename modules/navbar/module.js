import * as Core from "/modules/core/module.js"

const NAVBAR_ID_PREFIX = "navbar_";
export const POSITION_DONT_CARE = 0;

export class NavbarEntry {
    #IDSuffix;
    #leadsTo;
    constructor(IDSuffix, leadsTo) {
        this.#IDSuffix = IDSuffix;
        this.#leadsTo = leadsTo;
    }

    get IDSuffix() {
        return this.#IDSuffix;
    }

    get leadsTo() {
        return this.#leadsTo;
    }
}

export function addNavbarEntry(entry, stylesheetPath, atIndex = POSITION_DONT_CARE) {
    if(!(entry instanceof NavbarEntry)) throw new TypeError("entry is not of type NavbarEntry");
    if(!Number.isFinite(atIndex)) throw new TypeError("atIndex must be an int");

    let entryBtn = NAVBAR_ENTRY_TEMPLATE.cloneNode(true).content.cloneNode(true).querySelector("*");

    entryBtn.id = `${NAVBAR_ID_PREFIX}${entry.IDSuffix}`;

    entryBtn.addEventListener("click", (evt) => Core.gotoPage(entry.leadsTo));

    let css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = stylesheetPath;
    NAVBAR.parentNode.appendChild(css);

    if(atIndex != POSITION_DONT_CARE) entryBtn.style.setProperty("order", atIndex);
    NAVBAR.appendChild(entryBtn);
    return entryBtn;
}

export function addNavbarDropdown(IDSuffix, stylesheetPath, entries, atIndex = POSITION_DONT_CARE) {
    if(!Number.isFinite(atIndex)) throw new TypeError("atIndex must be an int");
    if(!Array.isArray(entries)) throw new TypeError("entries must be an Array[NavbarEntry]");
    entries.forEach(element => {
        if(!(element instanceof NavbarEntry)) throw new TypeError("entries must be an Array[NavbarEntry]");
    });

    let entryMenu = NAVBAR_DROPDOWN.cloneNode(true).content.cloneNode(true).querySelector("*");
    entryMenu.id = `${NAVBAR_ID_PREFIX}${IDSuffix}`;

    let css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = stylesheetPath;
    NAVBAR.parentNode.appendChild(css);

    const entryMenuList = entryMenu.querySelector(".dropdown_entry_list");

    for(const dropdownEntryIdx in entries) {
        const dropdownEntry = entries[dropdownEntryIdx];
        let entryInstance = NAVBAR_DROPDOWN_ENTRY.cloneNode(true).content.cloneNode(true).querySelector("*");
        entryInstance.id = `${NAVBAR_ID_PREFIX}${IDSuffix}_${dropdownEntry.IDSuffix}`;
        entryInstance.addEventListener("click", (evt) => Core.gotoPage(dropdownEntry.leadsTo));
        entryMenuList.appendChild(entryInstance);
    }

    if(atIndex != POSITION_DONT_CARE) entryMenu.style.setProperty("order", atIndex);
    NAVBAR.appendChild(entryMenu);
    return entryMenu;
}

export function getNavbarEntry(IDSuffix) {
    return document.getElementById(`${NAVBAR_ID_PREFIX}${IDSuffix}`);
}

await Core.spawnElementFromFile("/modules/navbar/navbar.html");
const NAVBAR = document.getElementById("navbar");
const NAVBAR_ENTRY_TEMPLATE = document.getElementById("template_navbar_button");
const NAVBAR_DROPDOWN = document.getElementById("template_navbar_dropdown");
const NAVBAR_DROPDOWN_ENTRY = document.getElementById("template_navbar_dropdown_entry");

NAVBAR.parentElement.insertBefore(NAVBAR, NAVBAR.parentElement.firstChild);

addNavbarEntry(new NavbarEntry("home", "/pages/home/home.html"), "/pages/home/navbar.css", -9999);
addNavbarDropdown("cheatsheets", "/pages/cheatsheets/navbar.css", [
    new NavbarEntry("html", "/pages/cheatsheets/html.html"),
    new NavbarEntry("css", "/pages/cheatsheets/css.html"),
    new NavbarEntry("js", "/pages/cheatsheets/js.html")
], -9998);
addNavbarEntry(new NavbarEntry("portfolio", "/pages/portfolio/portfolio.html"), "/pages/portfolio/navbar.css", -9997);
