// var popupId = null;
// var popupLifeCycle = 0; // 0 - close, 1 - creation, 2 - created
//
// chrome.windows.onCreated.addListener(function (e) {
//     if (popupLifeCycle == 1) {
//         popupId = e.id;
//         popupLifeCycle = 2;
//         sendMessageToTabs("reconnect");
//     }
// });
//
// chrome.action.onClicked.addListener(function (tab) {
//     if (popupLifeCycle == 0) {
//         popupLifeCycle = 1;
//         chrome.windows.create({
//             url: "popup.html",
//             type: "popup",
//             width: 800,
//             height: 600
//         });
//     } else {
//         chrome.windows.update(popupId, {focused: true});
//     }
// });
//
// function sendMessageToTabs(msg) {
//     chrome.tabs.query({}, function (tabs) {
//         for (var i = 0; i < tabs.length; i++) {
//             chrome.tabs.sendMessage(tabs[i].id, {extensionONU: msg});
//         }
//     });
// }
//
// chrome.windows.onRemoved.addListener(function (windowId) {
//     if (windowId == popupId) {
//         popupLifeCycle = 0;
//     }
// });
