// Your script here.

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

function speak() {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }

  if (voices.length === 0) {
    alert("No voices available!");
    return;
  }

  if (msg.text.trim() === "") {
    alert("Please enter some text!");
    return;
  }

  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );

  msg.rate = document.querySelector('[name="rate"]').value;
  msg.pitch = document.querySelector('[name="pitch"]').value;

  speechSynthesis.speak(msg);
}

function stop() {
  speechSynthesis.cancel();
}

function setOption() {
  msg.rate = document.querySelector('[name="rate"]').value;
  msg.pitch = document.querySelector('[name="pitch"]').value;
}

speechSynthesis.addEventListener("voiceschanged", populateVoices);

populateVoices();


speakButton.addEventListener("click", speak);


stopButton.addEventListener("click", stop);


options.forEach(option => {
  option.addEventListener("input", setOption);
});

voicesDropdown.addEventListener("change", setOption);
