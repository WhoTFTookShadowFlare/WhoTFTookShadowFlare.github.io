import * as Core from "/modules/core/module.js";
// import * as Achievements from "/modules/achievements/module.js";

const KEY_ELEMENT_DESCRIPTION = "description";
const KEY_ELEMENT_EXAMPLE = "example";

const CHEATSHEET_TABLE = document.querySelector("#cheatsheetContent");
const ENTRY_TEMPLATE = document.querySelector("#templateCheatSheetEntry");

const script = document.querySelector("#pageScript");

Core.setTitle(`${script.getAttribute("title")} Cheatsheet`);

const ENTRY_PREFIX = script.getAttribute("entryPrefix");
const ENTRY_SUFFIX = script.getAttribute("entrySuffix");

const data = await fetch(script.getAttribute("dataLocation"))
    .then(response => {
        if(!response.ok) throw new Core.FetchError(script.getAttribute("dataLocation"), response.status);
        return response.text();
    })
    .then(text => {
        return JSON.parse(text);
    })
    .catch(error => {
        Core.showFatalError(error);
    });

for(const element in data) {
    const elementDesc = data[element][KEY_ELEMENT_DESCRIPTION];
    const elementExmp = data[element][KEY_ELEMENT_EXAMPLE];

    const entry = ENTRY_TEMPLATE.cloneNode(true).content.cloneNode(true).querySelector("*");
    entry.setAttribute("id", `cheatsheet_${element.replace(/[\.\(\)]/g, '_')}`);

    const entryName = entry.querySelector(".elementName");
    const entryDesc = entry.querySelector(".elementDescription");
    const entryExmp = entry.querySelector(".elementExample");

    entryName.innerHTML = `${ENTRY_PREFIX}${element}${ENTRY_SUFFIX}`;
    entryDesc.innerHTML = elementDesc;
    entryExmp.innerHTML = elementExmp;

    CHEATSHEET_TABLE.appendChild(entry);
}
