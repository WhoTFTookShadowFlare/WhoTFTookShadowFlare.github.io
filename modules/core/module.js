export function appendChildEnsureScript(parent, child) {
    if(child instanceof HTMLScriptElement) {
        let script = document.createElement("script");
        if(child.src) script.src = child.src;
        if(child.id) script.id = child.id;
        if(child.text) script.text = child.text;
        if(child.type) script.type = child.type;
        parent.appendChild(script);
    } else {
        parent.appendChild(child);
    }
}

export function reloadScript(script) {
    let clone = document.createElement("script");
    if(script.src) clone.src = script.src;
    if(script.id) clone.id = script.id;
    if(script.text) clone.text = script.text;
    if(script.type) clone.type = script.type;
    script.replaceWith(clone);
}

export function spawnElementFromFile(path) {
    fetch(path)
        .then(response => response.text())
        .then(text => {
            const doc = Document.parseHTMLUnsafe(text);
            doc.head.childNodes.forEach(child => appendChildEnsureScript(document.head, child));
            doc.body.childNodes.forEach(child => appendChildEnsureScript(document.body, child));
        });
}

const NAVBAR_BUTTON_TEMPLATE = document.getElementById("template_navbar_button");
const DIV_NAVBAR = document.getElementById("navbar");
export function addNavbarElement(cssIDSuffix, leadsTo) {
    var instance = NAVBAR_BUTTON_TEMPLATE.content.cloneNode(true).querySelector("button");
    
    var attrNode = document.createAttribute("id");
    attrNode.value = `navbar_${cssIDSuffix}`;
    instance.setAttributeNode(attrNode);

    instance.addEventListener("click", (evt) => gotoPage(leadsTo));

    DIV_NAVBAR.appendChild(instance);
}

class PageLoadError extends Error {
    constructor(page, statusCode) {
        super();
        this.page = page;
        this.statusCode = statusCode;
    }

    toString() {
        return `Failed to load page "${this.page}" with error ${this.statusCode}`;
    }
}

const DIV_PAGE_FAILURE = document.getElementById("loadError");
const DIV_PAGE_LOADING = document.getElementById("loadPageThrobber");
const DIV_PAGE_DISPLAY = document.getElementById("pageContent");
export function gotoPage(page) {
    DIV_PAGE_DISPLAY.setAttribute("hidden", "");
    DIV_PAGE_FAILURE.setAttribute("hidden", "");
    DIV_PAGE_LOADING.removeAttribute("hidden");

    fetch(page)
        .then(response => {
            if(!response.ok) {
                throw new PageLoadError(page, response.status);
            }
            return response.text();
        })
        .then(text => {
            let spawnDoc = Document.parseHTMLUnsafe(text);
            let docContent = document.importNode(spawnDoc.body, true);
            while(docContent.childNodes.length > 0)
                DIV_PAGE_DISPLAY.appendChild(docContent.childNodes[0]);

            DIV_PAGE_DISPLAY.querySelectorAll("script").forEach(script => reloadScript(script));

            DIV_PAGE_LOADING.setAttribute("hidden", "");
            DIV_PAGE_DISPLAY.removeAttribute("hidden");
        })
        .catch(reason => {
            console.error(reason.toString());
            DIV_PAGE_LOADING.setAttribute("hidden", "");
            DIV_PAGE_FAILURE.removeAttribute("hidden");
        });
    
    while(DIV_PAGE_DISPLAY.childNodes.length > 0)
        DIV_PAGE_DISPLAY.childNodes[0].remove();
}

addNavbarElement("home", "/pages/home.html");
