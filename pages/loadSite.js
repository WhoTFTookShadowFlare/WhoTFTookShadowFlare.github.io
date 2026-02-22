const SCRIPT = document.getElementById("loadSite");
const GOTO = SCRIPT.getAttribute("from");

if(document.getElementById("module_core") == null) {
    window.location.href = `/index.html?goto=${GOTO}`;
}
