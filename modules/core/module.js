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
    for(const attr of script.attributes) {
        let cloneAttr = document.createAttribute(attr.name);
        if(attr.name == "src") cloneAttr.value = attr.value + `?t=${new Date().getTime()}`;
        else cloneAttr.value = attr.value;
        clone.setAttributeNode(cloneAttr);
    }
    script.replaceWith(clone);
}

export function spawnElementFromFile(path, parent = null) {
    if(parent === null) parent = document.body;
    return fetch(path)
        .then(response => response.text())
        .then(text => {
            const spawnDoc = Document.parseHTMLUnsafe(text);
            const content = document.importNode(spawnDoc.body, true);
            while(content.childNodes.length > 0) {
                if(typeof(content.childNodes[0].querySelectorAll) === "function")
                    content.childNodes[0].querySelectorAll("script").forEach(script => reloadScript(script));
                let child = content.childNodes[0];
                parent.appendChild(child);
                if(child instanceof HTMLScriptElement) reloadScript(child);
            }
        });
}

export class FetchError extends Error {
    constructor(file, statusCode) {
        super();
        this.file = file;
        this.statusCode = statusCode;
    }

    toString() {
        return `Failed to fetch file "${this.file}" with error ${this.statusCode}`;
    }
}

class PageLoadError extends FetchError {
    constructor(page, statusCode) {
        super(page, statusCode);
    }

    toString() {
        return `Failed to load page "${this.file}" with error ${this.statusCode}`;
    }
}

const DIV_PAGE_FAILURE = document.getElementById("loadError");
const DIV_PAGE_LOADING = document.getElementById("loadPageThrobber");
const DIV_PAGE_DISPLAY = document.getElementById("pageContent");
export function gotoPage(page) {
    DIV_PAGE_DISPLAY.setAttribute("hidden", "");
    DIV_PAGE_FAILURE.setAttribute("hidden", "");
    DIV_PAGE_LOADING.removeAttribute("hidden");

    while(DIV_PAGE_DISPLAY.childNodes.length > 0)
        DIV_PAGE_DISPLAY.childNodes[0].remove();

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

            window.history.pushState({}, "", page);
        })
        .catch(reason => {
            showFatalError(reason);
        });
}

export function showFatalError(error) {
    if(!(error instanceof Error)) return;
    setTitle(error.statusCode);
    DIV_PAGE_DISPLAY.hidden = true;
    DIV_PAGE_LOADING.hidden = true;
    DIV_PAGE_FAILURE.hidden = false;

    DIV_PAGE_FAILURE.querySelector("#loadErrorString").innerHTML = error.toString();
}

export function setTitle(title) {
    document.getElementById("title").innerText = title;
}

export class SaveDataEvent extends Event {
    static EVENT_NAME = "saveData";
    constructor() {
        super(SaveDataEvent.EVENT_NAME);
    }
}

export function saveData() {
    document.dispatchEvent(new SaveDataEvent());
}

if(window.debug === undefined) window.debug = {};
window.debug.core = {
    gotoPage: gotoPage,
    spawnElementFromFile: spawnElementFromFile,
    setTitle: setTitle
};
