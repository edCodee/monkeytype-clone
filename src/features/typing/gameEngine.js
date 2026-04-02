import { getRandomWords } from "./wordProvider.js";
import { INITIAL_TIME } from "../../shared/constants/config.js";
import {
  renderWords,
  focusInput,
  updateLetterStatus,
  moveCursorToNext,
  updateTimeDisplay,
  showResults,
  resetUI,
} from "./domRenderer.js";

export const gameState = {
  words: [],
  currentWordIndex: 0,
  currentLetterIndex: 0,
  correctLetters: 0,
  errorLetters: 0,
  timeRemaining: 0,
  isPlaying: false,
  isFinished: false,
};

export function initTypingGame() {
  gameState.words = getRandomWords(40);
  gameState.currentWordIndex = 0;
  gameState.currentLetterIndex = 0;
  gameState.correctLetters = 0;
  gameState.errorLetters = 0;
  gameState.timeRemaining = INITIAL_TIME;
  gameState.isPlaying = false;
  gameState.isFinished = false;

  renderWords(gameState.words);
  focusInput();
}

export function processInput(key) {
  if (gameState.isFinished) return;

  if (!gameState.isPlaying) startGame(); // TODO: Activar con el temporizador

  const currentWord = gameState.words[gameState.currentWordIndex];

  // 1. Manejo de Backspace
  if (key === "Backspace") {
    if (gameState.currentLetterIndex === 0) return;

    gameState.currentLetterIndex--;
    updateLetterStatus(
      gameState.currentWordIndex,
      gameState.currentLetterIndex,
      "clear",
    );
    moveCursorToNext(gameState.currentWordIndex, gameState.currentLetterIndex);
    return;
  }

  // 2. Manejo de Espacio (saltar palabra)
  if (key === " ") {
    if (gameState.currentLetterIndex === 0) return;

    gameState.currentWordIndex++;
    gameState.currentLetterIndex = 0;
    moveCursorToNext(gameState.currentWordIndex, gameState.currentLetterIndex);
    return;
  }

  // 3. Bloqueo si excedemos la longitud de la palabra (sin extras por ahora)
  if (gameState.currentLetterIndex >= currentWord.length) return;

  // 4. Validación de la letra tipeada
  const expectedLetter = currentWord[gameState.currentLetterIndex];
  const isCorrect = key === expectedLetter;

  if (isCorrect) {
    gameState.correctLetters++;
    updateLetterStatus(
      gameState.currentWordIndex,
      gameState.currentLetterIndex,
      "correct",
    );
  } else {
    gameState.errorLetters++;
    updateLetterStatus(
      gameState.currentWordIndex,
      gameState.currentLetterIndex,
      "incorrect",
    );
  }

  // 5. Avanzar índice y mover cursor visual
  gameState.currentLetterIndex++;
  moveCursorToNext(gameState.currentWordIndex, gameState.currentLetterIndex);
}

let timerInterval; // Variable global para guardar el ID del intervalo

function startGame() {
  gameState.isPlaying = true;

  // setInterval ejecuta esta función cada 1000 milisegundos (1 segundo)
  timerInterval = setInterval(() => {
    gameState.timeRemaining--;
    updateTimeDisplay(gameState.timeRemaining); // Le decimos al DOM que actualice el número

    // ¿Se acabó el tiempo?
    if (gameState.timeRemaining <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timerInterval);
  gameState.isPlaying = false;
  gameState.isFinished = true;

  // MATEMÁTICA SENIOR DE TYPING
  // 1 palabra estándar = 5 caracteres.
  const totalKeystrokes = gameState.correctLetters + gameState.errorLetters;
  const minutes = INITIAL_TIME / 60;

  // WPM Neto (solo contamos las letras correctas)
  const wpm = Math.round(gameState.correctLetters / 5 / minutes) || 0;

  // Precisión (Accuracy)
  const accuracy =
    totalKeystrokes > 0
      ? Math.round((gameState.correctLetters / totalKeystrokes) * 100)
      : 0;

  // Le decimos al DOM que muestre la pantalla final
  showResults(wpm, `${accuracy}%`);
}

// 3. NUEVA FUNCIÓN: Reinicio en memoria
export function resetGame() {
  clearInterval(timerInterval);

  // 1. Reiniciamos el estado lógico y generamos nuevas palabras
  initTypingGame();
  // 2. Restauramos la vista
  resetUI();
}
