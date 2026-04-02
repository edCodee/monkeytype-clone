// src/features/typing/wordProvider.js

// Un diccionario base. En un proyecto real, esto podría venir de una API.
const WORDS = [
  "javascript", "html", "css", "desarrollo", "frontend", "backend",
  "servidor", "variable", "constante", "funcion", "objeto", "arreglo",
  "promesa", "asincrono", "componente", "estado", "propiedad", "evento",
  "teclado", "pantalla", "codigo", "repositorio", "commit", "merge"
];

/**
 * Obtiene un array de palabras aleatorias.
 * @param {number} count - Cantidad de palabras a generar.
 * @returns {string[]} Array de palabras.
 */
export function getRandomWords(count = 50) {
  const result = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    result.push(WORDS[randomIndex]);
  }
  return result;
}