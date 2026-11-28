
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


function stop() {
  speechSynthesis.cancel();
}

function setOption() {
  const wasSpeaking = speechSynthesis.speaking;

  msg[this.name] = parseFloat(this.value);

  if (wasSpeaking) {
    speechSynthesis.cancel();

    msg.text = textInput.value;

    speechSynthesis.speak(msg);
  }
}


speechSynthesis.addEventListener(
  "voiceschanged",
  populateVoices
);

populateVoices();

speakButton.addEventListener("click", speak);
stopButton.addEventListener("click", stop);

voicesDropdown.addEventListener("change", setVoice);

rate.addEventListener("input", setOption);
pitch.addEventListener("input", setOption);
