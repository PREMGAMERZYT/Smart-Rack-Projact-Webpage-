const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");

const MANNAGER_PASSWORD = "Prem2563";

const managerBtn = document.getElementById("manager-btn");
const passwordModal = document.getElementById("password-modal");
const passwordInput = document.getElementById("manager-password-input");
const passwordError = document.getElementById("password-error");
const cancelBtn = document.getElementById("cancel-modal-btn");
const submitBtn = document.getElementById("submit-password-btn");

managerBtn.addEventListener("click", function () {
    passwordModal.style.display = "flex";
    passwordInput.value = "";
    passwordError.style.display = "none";
    passwordInput.focus();
});

cancelBtn.addEventListener("click", function () {
    passwordModal.style.display = "none";
});

function checkpassword() {
    if (passwordInput.value === MANNAGER_PASSWORD) {
        passwordModal.style.display = "none";
        window.location.href = "ManagerPage/manager.html";
    } else {
        passwordError.style.display = "block";
        passwordInput.value = "";
    }
}

submitBtn.addEventListener("click", checkpassword);

passwordInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        checkpassword();
    }
});



client.on("connect", function () {
    online.style.display = "flex";
    offline.style.display = "none";
    client.subscribe("smartrack_prem/shelf1/weight");
    client.subscribe("smartrack_prem/test");
    client.subscribe("smartrack_shelf3");

})

client.on("close", function () {
    online.style.display = "none";
    offline.style.display = "flex";
})

client.on("message", function (topic, payload) {

    let msg = payload.toString();

    if (topic === "smartrack_prem/shelf1/weight") {

        document.getElementById("item-countq").innerText = msg;

        if (msg <= 100) {
            document.getElementById("Status-of-stock").innerText = "LOW";
            document.getElementById("status-of-stock-ok").style.display = "none";
            document.getElementById("status-of-stock-low").style.display = "flex";
            document.getElementById("firstshelf").style.border = "2px solid red";
        } else if (msg <= 400 && msg > 100) {
            document.getElementById("Status-of-stock").innerText = "Normal";
            document.getElementById("status-of-stock-ok").style.display = "flex";
            document.getElementById("status-of-stock-low").style.display = "none";
            document.getElementById("firstshelf").style.border = "2px solid #303742";
        } else {
            document.getElementById("Status-of-stock").innerText = "Full";
            document.getElementById("status-of-stock-low").style.display = "none";
            document.getElementById("status-of-stock-ok").style.display = "flex";
            document.getElementById("firstshelf").style.border = "2px solid #303742";
        }
    }
    if (topic === "smartrack_prem/test") {
        document.getElementById("items1").innerText = msg;
        if (msg <= 100) {
            document.getElementById("low-status").innerText = "LOW";
            document.getElementById("status-of-stock-ok1").style.display = "none";
            document.getElementById("status-of-stock-low1").style.display = "flex";
            document.getElementById("secondshelf").style.border = "2px solid red";
        } else if (msg <= 400 && msg > 100) {
            document.getElementById("low-status").innerText = "Normal";
            document.getElementById("status-of-stock-ok1").style.display = "flex";
            document.getElementById("status-of-stock-low1").style.display = "none";
            document.getElementById("secondshelf").style.border = "2px solid #303742";
        } else {
            document.getElementById("low-status").innerText = "Full";
            document.getElementById("status-of-stock-low1").style.display = "none";
            document.getElementById("status-of-stock-ok").style.display = "flex";
            document.getElementById("secondshelf").style.border = "2px solid #303742";
        }
    }

    if (topic === "smartrack_shelf3") {
        document.getElementById("items2").innerText = msg;
        if (msg <= 100) {
            document.getElementById("low-status2").innerText = "LOW";
            document.getElementById("status-of-stock-ok2").style.display = "none";
            document.getElementById("status-of-stock-low2").style.display = "flex";
            document.getElementById("thiredshelf").style.border = "2px solid red";
        } else if (msg <= 400 && msg > 100) {
            document.getElementById("low-status2").innerText = "Normal";
            document.getElementById("status-of-stock-ok2").style.display = "flex";
            document.getElementById("status-of-stock-low2").style.display = "none";
            document.getElementById("thiredshelf").style.border = "2px solid #303742";
        } else {
            document.getElementById("low-status2").innerText = "Full";
            document.getElementById("status-of-stock-low2").style.display = "none";
            document.getElementById("status-of-stock-ok2").style.display = "flex";
            document.getElementById("thiredshelf").style.border = "2px solid #303742";
        }
    }
}) 