const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");

client.on("connect", function () {
    online.style.display = "flex";
    offline.style.display = "none";
    client.subscribe("smartrack_prem/shelf1/weight");
    client.subscribe("smartrack_prem/test");
    client.subscribe("smartrack_shelf3");

});

client.on("close", function () {
    online.style.display = "none";
    offline.style.display = "flex";
});