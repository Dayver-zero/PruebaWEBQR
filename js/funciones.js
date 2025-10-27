const frases = [
    "¡No te rindas, el bug es temporal!",
    "Cada línea de código cuenta.",
    "¡Hoy es un gran día para compilar sin errores!",
    "El mejor código es el que compartes.",
    "Recuerda: incluso los errores te hacen mejor.",
    "Tu lógica cambiará el mundo.",
    "Programar es crear universos con palabras.",
    "¡Confía en tu sintaxis!",
    "Siempre hay una solución, solo hay que buscarla.",
    "Tu esfuerzo será recompensado.",
    "Haz hoy lo que tu yo del futuro agradecerá.",
    "Mientras otros duermen, tú compilas.",
    "La creatividad se escribe en código.",
    "Una mente lógica también puede ser brillante.",
    "El progreso se mide en commits.",
    "A veces fallar es aprender.",
    "No necesitas suerte, solo lógica y paciencia.",
    "Debuggear es un superpoder."
  ];
  
  function mostrarFrase() {
    const frase = document.createElement('div');
    frase.className = 'frase';
    frase.textContent = frases[Math.floor(Math.random() * frases.length)];
  
    const x = Math.random() * (window.innerWidth - 300);
    const y = Math.random() * (window.innerHeight - 50);
    frase.style.left = `${x}px`;
    frase.style.top = `${y}px`;
  
    document.body.appendChild(frase);
  
    // Eliminar tras 1 segundo
    setTimeout(() => {
      frase.remove();
    }, 1300);
  }
  
  // Mostrar una frase cada 1.3 segundos (ligera pausa entre una y otra)
  setInterval(mostrarFrase, 1500);
  setInterval(mostrarFrase, 2000);
  setInterval(mostrarFrase, 2500);
  setInterval(mostrarFrase, 3000);
  setInterval(mostrarFrase, 2500);
  setInterval(mostrarFrase, 2000);
  setInterval(mostrarFrase, 1500);
  setInterval(mostrarFrase, 1000);
  
  