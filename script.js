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

let esp32timer = null;

function showEspOnline() {
  online.style.display = "flex";
  offline.style.display = "none";
}

function showEspOffline() {
  online.style.display = "none";
  offline.style.display = "flex";
}

function esp32IsAlive() {
  showEspOnline();

  clearTimeout(esp32timer);
  esp32timer = setTimeout(() => {
    showEspOffline();
  }, 4000);
}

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
  showEspOffline();
  //itenms
  client.subscribe("smarttrack/shelf/item1");
  client.subscribe("smarttrack/shelf/item2");
  client.subscribe("smarttrack/shelf/item3");
});

client.on("close", function () {
  online.style.display = "none";
  offline.style.display = "flex";
});

let alertsent = {
  shelf1: false,
  shelf2: false,
  shelf3: false,
};

function sendPhonenoti(shelfName, count) {
  const token = "9035069818:AAFHRVvMkhAVa9doOU4JH-nhA63X_G20p5g";
  const chatId = "-1005619234515";

  const text =
    `━━━━━━━━━━━━━━━━━━\n` +
    `🚨 <b>SMART RACK ALERT</b>\n` +
    `━━━━━━━━━━━━━━━━━━\n\n` +
    `📍 <b>Location:</b> ${shelfName}\n` +
    `📦 <b>Remaining:</b> <code>${count} items</code>\n` +
    `⚠️ <b>Status:</b> <b>LOW STOCK</b>\n\n` +
    `<i>Please restock this shelf soon.</i>`;

  const message = encodeURIComponent(text);

  fetch(
    `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&parse_mode=HTML&text=${message}`,
  ).catch((err) => console.log("Telegram error:", err));
}

client.on("message", function (topic, payload) {
  esp32IsAlive();
  let msg = Number(payload.toString().trim());
  if (isNaN(msg)) return;

  if (topic === "smarttrack/shelf/item1") {
    document.getElementById("item-countq").innerText = msg;

    if (msg <= 4) {
      document.getElementById("Status-of-stock").innerText = "LOW";
      document.getElementById("status-of-stock-ok").style.display = "none";
      document.getElementById("status-of-stock-low").style.display = "flex";
      document.getElementById("firstshelf").style.border = "2px solid red";
      if (!alertsent.shelf1) {
        sendPhonenoti("Shelf 1", msg);
        alertsent.shelf1 = true;
      }
    } else {
      document.getElementById("Status-of-stock").innerText = "Full";
      document.getElementById("status-of-stock-low").style.display = "none";
      document.getElementById("status-of-stock-ok").style.display = "flex";
      document.getElementById("firstshelf").style.border = "2px solid #303742";
      alertsent.shelf1 = false;
    }
  }
  if (topic === "smarttrack/shelf/item2") {
    document.getElementById("items1").innerText = msg;
    if (msg <= 4) {
      document.getElementById("low-status").innerText = "LOW";
      document.getElementById("status-of-stock-ok1").style.display = "none";
      document.getElementById("status-of-stock-low1").style.display = "flex";
      document.getElementById("secondshelf").style.border = "2px solid red";
      if (!alertsent.shelf2) {
        sendPhonenoti("Shelf 2", msg);
        alertsent.shelf2 = true;
      }
    } else {
      document.getElementById("low-status").innerText = "Full";
      document.getElementById("status-of-stock-low1").style.display = "none";
      document.getElementById("status-of-stock-ok1").style.display = "flex";
      document.getElementById("secondshelf").style.border = "2px solid #303742";
      alertsent.shelf2 = false;
    }
  }

  if (topic === "smarttrack/shelf/item3") {
    document.getElementById("items2").innerText = msg;
    if (msg <= 4) {
      document.getElementById("low-status2").innerText = "LOW";
      document.getElementById("status-of-stock-ok2").style.display = "none";
      document.getElementById("status-of-stock-low2").style.display = "flex";
      document.getElementById("thiredshelf").style.border = "2px solid red";
      if (!alertsent.shelf3) {
        sendPhonenoti("Shelf 3", msg);
        alertsent.shelf3 = true;
      }
    } else {
      document.getElementById("low-status2").innerText = "Full";
      document.getElementById("status-of-stock-low2").style.display = "none";
      document.getElementById("status-of-stock-ok2").style.display = "flex";
      document.getElementById("thiredshelf").style.border = "2px solid #303742";
      alertsent.shelf3 = false;
    }
  }
});
