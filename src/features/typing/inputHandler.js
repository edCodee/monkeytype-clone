// src/features/typing/inputHandler.js
import { processInput, resetGame } from "./gameEngine.js";
import { focusInput } from "./domRenderer.js";

export function setupInputHandler() {
  const hiddenInput = document.getElementById("hidden-input");
  const typingArea = document.getElementById("typing-area");
  const restartBtn=document.getElementById('restart-btn')

  // Si el usuario hace clic en el área de texto, aseguramos el foco en el input oculto
  typingArea.addEventListener("click", focusInput);

  // Escuchamos las teclas
  hiddenInput.addEventListener("keydown", (event) => {
    // Evitamos comportamientos por defecto indeseados
    if (event.key === " ") event.preventDefault(); // Evita que la barra espaciadora haga scroll

    // Ignoramos teclas de control (Shift, Ctrl, Alt, etc.)
    if (
      event.key.length !== 1 &&
      event.key !== "Backspace" &&
      event.key !== " "
    )
      return;

    // Pasamos la tecla presionada al motor de juego
    processInput(event.key);
  });

  //reinicio en memoria
  restartBtn.addEventListener("click", () => {
    resetGame();
  });
}
