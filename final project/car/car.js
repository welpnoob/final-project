const phrases = [
  "How's your day going?",
  "How are you feeling?",
  "How are you today?",
  "How's your day been?",
  "How's everything going?"
];

const randomPhrase =
  phrases[Math.floor(Math.random() * phrases.length)];

document.getElementById("typingText").textContent = randomPhrase;
function openJournal() {
  document.getElementById("journalPopup").classList.add("show");
}

function closeJournal() {
  document.getElementById("journalPopup").classList.remove("show");
}

let selectedPictures = [];

function previewPictures(event) {
  const preview = document.getElementById("picturePreview");
  preview.innerHTML = "";
  selectedPictures = [];

  for (const file of event.target.files) {
    const reader = new FileReader();

    reader.onload = function () {
      selectedPictures.push(reader.result);

      const image = document.createElement("img");
      image.src = reader.result;
      image.alt = file.name;
      preview.appendChild(image);
    };

    reader.readAsDataURL(file);
  }
}

function saveJournal() {
  const date = document.getElementById("entryDate").value;
  const text = document.getElementById("entryText").value;
  const trip = JSON.parse(localStorage.getItem("currentTrip")) || {};

  if (!text.trim()) {
    alert("Please write something before saving.");
    return;
  }

  const entry = {
  date: date,
  text: text,
  pickup: trip.pickup || "Not provided",
  destination: trip.destination || "Not provided",
  weather: trip.weather || "Not provided",
  pictures: selectedPictures
};

  const entries =
    JSON.parse(localStorage.getItem("journalEntries")) || [];

  entries.unshift(entry);
  localStorage.setItem("journalEntries", JSON.stringify(entries));

  window.location.href = "entries.html";
}