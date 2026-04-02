// src/main.js
import "./css/variables.css";
import "./css/base.css";
import "./css/layout.css";
import "./features/typing/typing.css";

import { initTypingGame } from "./features/typing/gameEngine.js";
import { setupInputHandler } from "./features/typing/inputHandler.js";

// Inicialización de features
initTypingGame();
setupInputHandler();