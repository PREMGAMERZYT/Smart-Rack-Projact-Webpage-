const client = mqtt.connect("wss://mqtt-dashboard.com:8884/mqtt");
const online = document.querySelector(".connextion-status-online");
const offline = document.querySelector(".connextion-status-offline");

const trendup = document.querySelector(".trendup");
const trendown = document.querySelector(".trendown");

const inputbox = document.querySelector("#inputbox");
const savebutton = document.querySelector(".save-button-firstbox-secondrow");

//first shelf 1

savebutton.addEventListener("click", function () {
  const value = inputbox.value.trim();
  if (value > 0) client.publish("smartrack/shelf1", value, { retain: true });
});

client.on("connect", function () {
  online.style.display = "flex";
  offline.style.display = "none";
  client.subscribe("smartrack_prem/shelf1");
  client.subscribe("smartrack_prem/shelf2");
  client.subscribe("smartrack_prem/shelf3");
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
  let msg = Number(payload.toString());

  if (topic === "smartrack_prem/shelf1") {
    shelf1 = msg;
    document.getElementById("Grams-firstbox-secondrow").innerText = msg;
    if (msg <= 100) {
      document.getElementById("Instock").style.display = "none";
      document.getElementById("lowstock22").style.display = "flex";
    } else if (msg <= 500 && msg > 100) {
      document.getElementById("Instock").style.display = "flex";
      document.getElementById("lowstock22").style.display = "none";
    }
  }
  if (topic === "smartrack_prem/shelf2") {
    document.getElementById("Grams-second-secondrow").innerText = msg;
    shelf2 = msg;
    if (msg <= 100) {
      document.getElementById("Instock2").style.display = "none";
      document.getElementById("lowstock2").style.display = "flex";
    } else if (msg <= 500 && msg > 100) {
      document.getElementById("Instock2").style.display = "flex";
      document.getElementById("lowstock2").style.display = "none";
    }
  }
  if (topic === "smartrack_prem/shelf3") {
    shelf3 = msg;
    document.getElementById("Grams-thired-secondrow").innerText = msg;

    if (msg <= 100) {
      document.getElementById("Instock3").style.display = "none";
      document.getElementById("lowstock3").style.display = "flex";
    } else if (msg <= 500 && msg > 100) {
      document.getElementById("Instock3").style.display = "flex";
      document.getElementById("lowstock3").style.display = "none";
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

  let low_alert1 = 0;
  let low_alert2 = 0;
  let low_alert3 = 0;
  let low_alert_total;

  if (shelf1 <= 100) {
    low_alert1++;
  }

  if (shelf2 <= 100) {
    low_alert2++;
  }
  if (shelf3 <= 100) {
    low_alert3++;
  }

  low_alert_total = low_alert1 + low_alert2 + low_alert3;

  document.getElementById("alerts_num").innerText = low_alert_total;

  low_alert1 = 0;
  low_alert2 = 0;
  low_alert3 = 0;
  lastcount = totalitems;
});
