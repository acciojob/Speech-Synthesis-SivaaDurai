
function populateVoices() {
  voices = speechSynthesis.getVoices();

  voicesDropdown.innerHTML = voices
    .filter(voice => voice.lang.includes('en'))
    .map(voice => {
      return `<option value="${voice.name}">
        ${voice.name} (${voice.lang})
      </option>`;
    })
    .join('');
}

function setOption() {
  msg.rate = parseFloat(rate.value);
  msg.pitch = parseFloat(pitch.value);
}


function speak() {
  speechSynthesis.cancel();

  if (textInput.value.trim() === '') {
    alert('Please enter some text!');
    return;
  }

  if (voices.length === 0) {
    alert('No voices available!');
    return;
  }

  msg.voice = voices.find(
    voice => voice.name === voicesDropdown.value
  );


  msg.rate = parseFloat(rate.value);
  msg.pitch = parseFloat(pitch.value);

  
  msg.text = textInput.value;

  speechSynthesis.speak(msg);
}


function stop() {
  speechSynthesis.cancel();
}

speechSynthesis.addEventListener('voiceschanged', populateVoices);
populateVoices();

speakButton.addEventListener('click', speak);
stopButton.addEventListener('click', stop);

rate.addEventListener('input', setOption);
pitch.addEventListener('input', setOption);

voicesDropdown.addEventListener('change', speak);
