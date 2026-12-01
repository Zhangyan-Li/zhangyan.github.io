let water = document.querySelector(".water");
let synth;

let tile1 = document.querySelector("#tile1");
let tile2 = document.querySelector("#tile2");
let tile3 = document.querySelector("#tile3");
let tile4 = document.querySelector("#tile4");
let tile5 = document.querySelector("#tile5");
let tile6 = document.querySelector("#tile6");
let tile7 = document.querySelector("#tile7");
let tile8 = document.querySelector("#tile8");
let tile9 = document.querySelector("#tile9");
let tile10 = document.querySelector("#tile10");

async function playSound(event) {
  // Start the audio system after the user clicks
  await Tone.start();

  // Create the synthesizer after the first click
  if (!synth) {
    synth = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.005, decay: 0.3, sustain: 0.1, release: 1.2 }
    }).toDestination();
    synth.volume.value = 4;
  }

  // Which tile was clicked
  let tile = event.target;

  // Pick a different note for each tile
  let note;
  if (tile.id === "tile1") {
    note = "C4";
  } else if (tile.id === "tile2") {
    note = "D4";
  } else if (tile.id === "tile3") {
    note = "E4";
  } else if (tile.id === "tile4") {
    note = "G4";
  } else if (tile.id === "tile5") {
    note = "A4";
  } else if (tile.id === "tile6") {
    note = "C5";
  } else if (tile.id === "tile7") {
    note = "D5";
  } else if (tile.id === "tile8") {
    note = "E5";
  } else if (tile.id === "tile9") {
    note = "G5";
  } else if (tile.id === "tile10") {
    note = "A5";
  }

  // Make a drop under the tile (CSS makes it fall)
  let drop = document.createElement("div");
  drop.classList.add("drop");
  tile.appendChild(drop);

  // 0.6 seconds later the drop hits the water
  setTimeout(function () {
    drop.remove();
    synth.triggerAttackRelease(note, "8n");
    water.classList.add("wave");
  }, 600);

  // after the wave is done, reset the water
  setTimeout(function () {
    water.classList.remove("wave");
  }, 1400);
}

// Listen for a click on each tile
tile1.addEventListener("click", playSound);
tile2.addEventListener("click", playSound);
tile3.addEventListener("click", playSound);
tile4.addEventListener("click", playSound);
tile5.addEventListener("click", playSound);
tile6.addEventListener("click", playSound);
tile7.addEventListener("click", playSound);
tile8.addEventListener("click", playSound);
tile9.addEventListener("click", playSound);
tile10.addEventListener("click", playSound);
