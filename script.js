
function populateVoices() {
  voices = speechSynthesis.getVoices();

  
  voicesDropdown.innerHTML = "";

  if (voices.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No voices available";
    voicesDropdown.appendChild(option);
    return;
  }


  voices.forEach(voice => {
    const option = document.createElement("option");

    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;

    voicesDropdown.appendChild(option);
  });

  
  if (voices.length > 0) {
    voicesDropdown.value = voices[0].name;
    msg.voice = voices[0];
  }
}


function speak() {
  speechSynthesis.cancel();

  if (textInput.value.trim() === "") {
    return;
  }

  if (voices.length === 0) {
    alert("No voices available!");
    return;
  }

  msg.text = textInput.value;

  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  msg.rate = parseFloat(rate.value);
  msg.pitch = parseFloat(pitch.value);

  speechSynthesis.speak(msg);
}


function stop() {
  speechSynthesis.cancel();
}


function setVoice() {
  const selectedVoice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  if (selectedVoice) {
    msg.voice = selectedVoice;

    // Restart speech with the new voice
    speak();
  }
}

// Update rate and pitch
function setOption() {
  msg[this.name] = parseFloat(this.value);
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

options.forEach(option => {
  option.addEventListener("input", setOption);
});
