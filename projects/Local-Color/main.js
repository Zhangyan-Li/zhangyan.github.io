let colors = {
  "0": "#f2b5a7",
  "1": "#f6d38b",
  "2": "#b9d7a8",
  "3": "#8fc7c9",
  "4": "#9bb8e6",
  "5": "#b3a4de",
  "6": "#e8a4c4",
  "7": "#f4c9a0",
  "8": "#a8d8c2",
  "9": "#e6b86a",
  "-": "#7b8bb2"
};

let temperature = null;
let lastNumbers = "";

function showKey() {
  let key = document.querySelector("#key");
  for (let digit in colors) {
    let span = document.createElement("span");
    span.innerHTML = "<i style='background-color:" + colors[digit] + "'></i>" + digit;
    key.appendChild(span);
  }
}

function update() {
  let now = new Date();

  let hh = String(now.getHours()).padStart(2, "0");
  let mm = String(now.getMinutes()).padStart(2, "0");
  let ss = String(now.getSeconds()).padStart(2, "0");
  let mo = String(now.getMonth() + 1).padStart(2, "0");
  let dd = String(now.getDate()).padStart(2, "0");

  document.querySelector("#time").textContent = hh + ":" + mm + ":" + ss;
  document.querySelector("#date").textContent = mo + "." + dd;

  let numbers = hh + mm + ss + mo + dd;

  if (temperature !== null) {
    let temp = String(Math.round(temperature));
    document.querySelector("#temp").innerHTML = " &nbsp;·&nbsp; " + temp + "°C";
    numbers = numbers + temp;
  }

  if (numbers === lastNumbers) {
    return;
  }
  lastNumbers = numbers;

  let blobs = document.querySelector("#blobs");

  if (blobs.children.length !== numbers.length) {
    blobs.innerHTML = "";
    for (let i = 0; i < numbers.length; i++) {
      let blob = document.createElement("div");
      blob.classList.add("blob");
      blob.style.left = (i % 4) * 33 + "%";
      blob.style.top = Math.floor(i / 4) * 50 + "%";
      blobs.appendChild(blob);
    }
  }

  document.body.style.backgroundColor = colors[numbers[0]];

  for (let i = 0; i < numbers.length; i++) {
    blobs.children[i].style.backgroundColor = colors[numbers[i]];
  }
}

async function getWeather() {
  try {
    let url = "https://api.open-meteo.com/v1/forecast?latitude=40.73&longitude=-73.99&current=temperature_2m";
    let response = await fetch(url);
    let data = await response.json();
    temperature = data.current.temperature_2m;
  } catch (error) {
    temperature = null;
  }
  update();
}

showKey();
update();
setInterval(update, 1000);
getWeather();
setInterval(getWeather, 600000);
