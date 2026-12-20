const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");

client.on("connect", function () {
    online.style.display = "flex";
    offline.style.display = "none";

})

client.on("close", function () {
    online.style.display = "none";
    offline.style.display = "flex";
})