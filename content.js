let port = chrome.runtime.connect({name: "extensionONUConnect"});
let reconnect = false;

chrome.runtime.onMessage.addListener(async function (request, sender, sendResponse) {
    if (request.extensionONU === "reconnect") {
        reconnect = true;
    }
});

function postMessage(msg) {
    if (reconnect) {
        port.disconnect();
        port = chrome.runtime.connect({name: "extensionONUConnect"});
        reconnect = false;
    }
    try {
        port.postMessage(msg);
    } catch (e) {}
}

async function mainJober() {
    if (location.href.includes("moodle.onu.edu.ua/login")) {
        let loginStyle = await showMoodleLoginForm();
        if (loginStyle) {
            await pause(24 * 60 * 60 * 1000);
        }
    } else if (location.href.includes("testalf.onu.edu.ua/share/page")) {
        await showAlfrescoLoginForm();
    }
}

async function showMoodleLoginForm() {
    document.getElementById("login")?.setAttribute("style", "display: block !important;");
    return document.getElementById("login")?.getAttribute("style");
}

async function showAlfrescoLoginForm() {
    if (document.getElementsByClassName("form-fields login")[0]?.hidden) {
        document.getElementsByClassName("form-fields login")[0].hidden = false;
    }
}

async function start() {
    while (true) {
        try {
            await pause(100);
            await mainJober();
        } catch (e) {
            console.log(e);
            await pause(10000);
        }
    }
}

async function httpRequest(uri, type, json = null) {
    return new Promise(function (resolve, reject) {
        uri = encodeURI(uri);
        let xhr = new XMLHttpRequest();
        xhr.open(type, uri, true);
        xhr.setRequestHeader('Content-type', 'application/json');
        xhr.onload = function () {
            if (this.status >= 200 && this.status < 300) {
                resolve(xhr.response);
            } else {
                reject({
                    status: this.status,
                    statusText: xhr.statusText
                });
            }
        };
        xhr.onerror = function () {
            reject({
                status: this.status,
                statusText: xhr.statusText
            });
        };
        xhr.send(json);
    });
}

function pause(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

start();
