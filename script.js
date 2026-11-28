
let msg;
let voices = [];
let currentText = "";
let currentCharIndex = 0;
let isSpeaking = false;

const voicesDropdown = document.querySelector("#voices");
const rate = document.querySelector('[name="rate"]');
const pitch = document.querySelector('[name="pitch"]');
const textInput = document.querySelector('[name="text"]');
const speakButton = document.querySelector("#speak");
const stopButton = document.querySelector("#stop");

// Load available voices
function populateVoices() {
  voices = speechSynthesis.getVoices();

  voicesDropdown.innerHTML = voices
    .filter(voice => voice.lang.includes("en"))
    .map(voice => {
      return `<option value="${voice.name}">
        ${voice.name} (${voice.lang})
      </option>`;
    })
    .join("");
}

// Create and speak an utterance
function speak(startIndex = 0) {
  if (startIndex === 0) {
    currentText = textInput.value.trim();
    currentCharIndex = 0;
  }

  if (currentText === "") {
    alert("Please enter some text!");
    return;
  }

  if (voices.length === 0) {
    alert("No voices available!");
    return;
  }

  speechSynthesis.cancel();

  msg = new SpeechSynthesisUtterance(
    currentText.substring(startIndex)
  );

  // Apply selected voice
  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  // Apply current rate and pitch
  msg.rate = parseFloat(rate.value);
  msg.pitch = parseFloat(pitch.value);

  // Track current speech position
  msg.onboundary = function(event) {
    currentCharIndex = startIndex + event.charIndex;
  };

  msg.onend = function() {
    isSpeaking = false;
  };

  msg.onerror = function() {
    isSpeaking = false;
  };

  isSpeaking = true;

  speechSynthesis.speak(msg);
}

// Stop speech
function stop() {
  speechSynthesis.cancel();
  isSpeaking = false;
  currentCharIndex = 0;
}

// Update rate and pitch dynamically
function setOption() {
  const newRate = parseFloat(rate.value);
  const newPitch = parseFloat(pitch.value);

  if (msg) {
    msg.rate = newRate;
    msg.pitch = newPitch;
  }

  // Restart from the current position
  // with the updated settings
  if (isSpeaking && speechSynthesis.speaking) {
    const position = currentCharIndex;

    speechSynthesis.cancel();

    speak(position);
  }
}

// Change voice dynamically
function changeVoice() {
  if (isSpeaking) {
    speak(currentCharIndex);
  }
}

// Load voices when available
speechSynthesis.addEventListener(
  "voiceschanged",
  populateVoices
);

populateVoices();

// Speak button
speakButton.addEventListener("click", () => {
  speak();
});

// Stop button
stopButton.addEventListener("click", stop);

// Rate slider
rate.addEventListener("input", setOption);

// Pitch slider
pitch.addEventListener("input", setOption);

// Voice dropdown
voicesDropdown.addEventListener("change", changeVoice);
