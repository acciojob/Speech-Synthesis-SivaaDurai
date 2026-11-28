
function populateVoices() {
  voices = speechSynthesis.getVoices();

  voicesDropdown.innerHTML = voices
    .map(voice => {
      return `<option value="${voice.name}">
        ${voice.name} (${voice.lang})
      </option>`;
    })
    .join("");
}

// Select voice
function setVoice() {
  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  speak();
}

// Speak text
function speak() {
  speechSynthesis.cancel();

  msg.text = textInput.value;

  msg.rate = parseFloat(rate.value);
  msg.pitch = parseFloat(pitch.value);

  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  if (msg.text.trim() !== "") {
    speechSynthesis.speak(msg);
  }
}

// Stop speech
function stop() {
  speechSynthesis.cancel();
}

// Update rate and pitch dynamically
function setOption() {
  const wasSpeaking = speechSynthesis.speaking;

  msg[this.name] = parseFloat(this.value);

  if (wasSpeaking) {
    speechSynthesis.cancel();

    msg.text = textInput.value;

    speechSynthesis.speak(msg);
  }
}

// Load voices
speechSynthesis.addEventListener(
  "voiceschanged",
  populateVoices
);

populateVoices();

// Event listeners
speakButton.addEventListener("click", speak);
stopButton.addEventListener("click", stop);

voicesDropdown.addEventListener("change", setVoice);

rate.addEventListener("input", setOption);
pitch.addEventListener("input", setOption);
