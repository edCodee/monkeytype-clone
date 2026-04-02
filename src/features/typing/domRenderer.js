// src/features/typing/domRenderer.js

const wordsContainer = document.getElementById("words-container");
const hiddenInput = document.getElementById("hidden-input");

export function renderWords(wordsArray) {
  wordsContainer.innerHTML = "";

  wordsArray.forEach((word) => {
    const wordElement = document.createElement("span");
    wordElement.classList.add("word");

    word.split("").forEach((char) => {
      const letterElement = document.createElement("span");
      letterElement.classList.add("letter");
      letterElement.textContent = char;
      wordElement.appendChild(letterElement);
    });

    wordsContainer.appendChild(wordElement);
  });

  // Setup inicial del cursor
  const firstWord = wordsContainer.querySelector(".word");
  if (firstWord) {
    firstWord.classList.add("active");
    const firstLetter = firstWord.querySelector(".letter");
    if (firstLetter) firstLetter.classList.add("active");
  }
}

export function focusInput() {
  hiddenInput.focus();
}

export function updateLetterStatus(wordIndex, letterIndex, status) {
  const wordEl = wordsContainer.children[wordIndex];
  if (!wordEl) return;

  const letterEl = wordEl.children[letterIndex];
  if (!letterEl) return;

  // Reseteamos clases previas
  letterEl.classList.remove("correct", "incorrect");

  if (status !== "clear") {
    letterEl.classList.add(status);
  }
}

export function moveCursorToNext(wordIndex, letterIndex) {
  // 1. Limpieza absoluta: Buscamos TODO lo que tenga la clase active y se la quitamos
  const activeElements = wordsContainer.querySelectorAll(".active");
  activeElements.forEach((el) => el.classList.remove("active"));

  // 2. Asignamos el nuevo cursor
  const wordEl = wordsContainer.children[wordIndex];
  if (wordEl) {
    const letterEl = wordEl.children[letterIndex];
    if (letterEl) {
      letterEl.classList.add("active");
    } else {
      // Cursor al final de la palabra esperando el espacio
      wordEl.classList.add("active");
    }
  }
}

// Añadir al final de domRenderer.js
export function updateTimeDisplay(time) {
  const timeDisplay = document.getElementById("time-display");
  if (timeDisplay) {
    timeDisplay.textContent = time;
  }
}

export function showResults(wpm, accuracy) {
  document.getElementById("typing-area").classList.add("hidden");
  document.getElementById("results-area").classList.remove("hidden");

  document.getElementById("wpm-display").textContent = wpm;
  document.getElementById("accuracy-display").textContent = accuracy;
}

export function resetUI() {
  document.getElementById("results-area").classList.add("hidden");
  document.getElementById("typing-area").classList.remove("hidden");

  // Reseteamos el reloj visualmente
  const timeDisplay = document.getElementById("time-display");
  if (timeDisplay) timeDisplay.textContent = "30";
}
