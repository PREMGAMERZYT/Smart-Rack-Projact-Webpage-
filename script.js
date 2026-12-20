const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");



client.on("connect", function () {
    online.style.display = "flex";
    offline.style.display = "none";
    client.subscribe("smartrack_prem/shelf1/weight")

})

client.on("close", function () {
    online.style.display = "none";
    offline.style.display = "flex";
})

client.on("message", function (topic, payload) {
    let msg = payload.toString();
    document.getElementById("item-countq").innerText = msg;

    if (msg <= 100) {
        document.getElementById("Status-of-stock").innerText = "LOW";
    } else if (msg <= 400 && msg > 100) {
        document.getElementById("Status-of-stock").innerText = "Normal"
    } else {
        document.getElementById("Status-of-stock").innerText = "Full"
    }
}) 