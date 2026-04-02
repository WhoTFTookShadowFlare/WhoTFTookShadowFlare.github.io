import * as Core from "/modules/core/module.js"

Core.setTitle("Portfolio");

const KEY_ENTRY_NAME = "name";
const KEY_ENTRY_ICON = "icon";
const KEY_ENTRY_LINK = "link";

const PORTFOLIO_TABLE = document.getElementById("portfolio");

const TEMPLATE_PORTFOLIO_SECTION = document.getElementById("portfolioSection");
const TEMPLATE_PORTFOLIO_ENTRY = document.getElementById("portfolioEntry");

const data = await fetch("/pages/portfolio/content.json")
    .then(response => {
        if(!response.ok) throw new Core.FetchError("/pages/portfolio/content.json", response.status);
        return response.text();
    })
    .then(text => {
        return JSON.parse(text);
    })
    .catch(error => {
        Core.showFatalError(error);
    });

for(const section in data) {
    const sectionNodes = TEMPLATE_PORTFOLIO_SECTION.content.cloneNode(true).querySelectorAll('tr');

    const sectionHeader = sectionNodes[0].querySelector("td");
    const sectionContent = sectionNodes[1];
    
    for(const entry of data[section]) {
        const entryNode = TEMPLATE_PORTFOLIO_ENTRY.content.cloneNode(true).querySelector('*');
        const entryLink = entryNode.querySelector("a");
        const entryName = entryNode.querySelector("h3");
        const entryImg = entryNode.querySelector("img");

        entryLink.href = entry[KEY_ENTRY_LINK];
        entryName.innerHTML = entry[KEY_ENTRY_NAME];
        entryImg.src = entry[KEY_ENTRY_ICON];

        sectionContent.appendChild(entryNode);
    }

    sectionHeader.innerHTML = `${section}<br><hr>`;

    sectionNodes.forEach(node => {
        PORTFOLIO_TABLE.appendChild(node);
    });
}
