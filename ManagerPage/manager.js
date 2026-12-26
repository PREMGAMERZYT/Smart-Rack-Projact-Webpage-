const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");

const trendup = document.querySelector(".trendup");
const trendown = document.querySelector(".trendown");

const inputbox = document.querySelector("#inputbox");
const savebutton = document.querySelector(".save-button-firstbox-secondrow");

const inputbox2 = document.querySelector("#inputbox2");
const savebutton2 = document.querySelector(".save-button-second-secondrow");

const inputbox3 = document.querySelector("#inputbox3");
const savebutton3 = document.querySelector(".save-button-thired-secondrow");

const shelf1_bg = document.querySelector(".firstbox-secondrow");
const shelf2_bg = document.querySelector(".secondbox-secondrow");
const shelf3_bg = document.querySelector(".thiredbox-secondrow");

//first shelf 1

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

savebutton.addEventListener("click", function () {
  const value = inputbox.value.trim();
  if (value > 0) client.publish("smartrack/shelf1", value, { retain: true });
});

savebutton2.addEventListener("click", function () {
  const value = inputbox2.value.trim();
  if (value > 0) client.publish("smartrack/shelf2", value, { retain: true });
});

savebutton3.addEventListener("click", function () {
  const value = inputbox3.value.trim();
  if (value > 0) client.publish("smartrack/shelf3", value, { retain: true });
});

client.on("connect", function () {
  showEspOffline();
  //grams
  client.subscribe("smartrack_prem/shelf1");
  client.subscribe("smartrack_prem/shelf2");
  client.subscribe("smartrack_prem/shelf3");
  //items
  client.subscribe("smarttrack/shelf/item1");
  client.subscribe("smarttrack/shelf/item2");
  client.subscribe("smarttrack/shelf/item3");
});

client.on("close", function () {
  online.style.display = "none";
  offline.style.display = "flex";
});

let shelf1 = 0;
let shelf2 = 0;
let shelf3 = 0;

let lastcount = 0;

client.on("message", function (topic, payload) {
  esp32IsAlive();
  let msg = Number(payload.toString());

  if (topic === "smartrack_prem/shelf1") {
    document.getElementById("Grams-firstbox-secondrow").innerText = msg + " g";
  }
  if (topic === "smartrack_prem/shelf2") {
    document.getElementById("Grams-second-secondrow").innerText = msg + " g";
  }
  if (topic === "smartrack_prem/shelf3") {
    document.getElementById("Grams-thired-secondrow").innerText = msg + " g";
  }
  if (topic === "smarttrack/shelf/item1") {
    document.getElementById("Items1").innerText = msg;
    shelf1 = msg;
    if (shelf1 <= 3) {
      document.getElementById("Instock").style.display = "none";
      document.getElementById("lowstock22").style.display = "flex";
      shelf1_bg.style.backgroundColor = "#4b1c23";
      shelf1_bg.style.border = "2px solid red";
    } else {
      document.getElementById("Instock").style.display = "flex";
      document.getElementById("lowstock22").style.display = "none";
      shelf1_bg.style.backgroundColor = "#1e293b";
      shelf1_bg.style.border = "2px solid #303742";
    }
  }
  if (topic === "smarttrack/shelf/item2") {
    document.getElementById("Items2").innerText = msg;
    shelf2 = msg;
    if (shelf2 <= 3) {
      document.getElementById("Instock2").style.display = "none";
      document.getElementById("lowstock2").style.display = "flex";
      shelf2_bg.style.backgroundColor = "#4b1c23";
      shelf2_bg.style.border = "2px solid red";
    } else {
      document.getElementById("Instock2").style.display = "flex";
      document.getElementById("lowstock2").style.display = "none";
      shelf2_bg.style.backgroundColor = "#1e293b";
      shelf2_bg.style.border = "2px solid #303742";
    }
  }
  if (topic === "smarttrack/shelf/item3") {
    document.getElementById("Iteam3").innerText = msg;
    shelf3 = msg;
    if (shelf3 <= 3) {
      document.getElementById("Instock3").style.display = "none";
      document.getElementById("lowstock3").style.display = "flex";
      shelf3_bg.style.backgroundColor = "#4b1c23";
      shelf3_bg.style.border = "2px solid red";
    } else {
      document.getElementById("Instock3").style.display = "flex";
      document.getElementById("lowstock3").style.display = "none";
      shelf3_bg.style.backgroundColor = "#1e293b";
      shelf3_bg.style.border = "2px solid #303742";
    }
  }

  let totalitems = shelf1 + shelf2 + shelf3;
  document.getElementById("totalcountnumber").innerText = totalitems;

  if (totalitems > lastcount) {
    trendup.style.display = "block";
    trendown.style.display = "none";
  } else if (totalitems < lastcount) {
    trendown.style.display = "block";
    trendup.style.display = "none";
  }

  let low_alert_total = 0;

  if (shelf1 <= 3) {
    low_alert_total++;
  }

  if (shelf2 <= 3) {
    low_alert_total++;
  }
  if (shelf3 <= 3) {
    low_alert_total++;
  }

  document.getElementById("alerts_num").innerText = low_alert_total;

  low_alert_total = 0;
  lastcount = totalitems;
});
