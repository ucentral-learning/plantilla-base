/* Capa Universidad Central · comportamientos de la piel
   ------------------------------------------------------------------
   Cada comportamiento entra con la primera pieza del catálogo de Universidad
   Central que lo usa (UCEN-001, D19 y criterio 6). Hoy: el sonido de la
   evaluación y la carátula del video (UCEN-002). Pódcast, globos de los puntos interactivos, indicio de
   interacción y conteo de cifras los trae catalogo.js del motor: la piel no
   los repite. */

/* Sonido de la evaluación (UCEN-001 T7: Pregunta y Relacionar de la plantilla-base)
   ------------------------------------------------------------------
   El motor avisa con eventos y no suena: ova:quiz-respuesta (una Pregunta
   respondida, detail.correcta), ova:empar-comprobado (un Relacionar comprobado,
   detail.aciertos y detail.total) y ova:evalquiz-avance (la evaluación pasa a la
   diapositiva siguiente). Aquí cada uno tiene su señal, sintetizada con WebAudio
   (sin archivos de audio): acierto, dos notas que suben; error, dos notas graves
   que bajan; avance, un toque corto. Sin esta capa el curso funciona igual, en
   silencio. El AudioContext nace en el primer evento, que siempre sale de un
   clic, así el navegador no lo bloquea. */
(() => {
  'use strict';

  const VOLUMEN = 0.1;
  let ctx = null;

  function audio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // notas: [frecuencia en Hz, duración en s]; cada una con ataque y caída suaves
  function sonar(notas, forma = 'sine') {
    const ac = audio();
    if (!ac) return;
    let t = ac.currentTime;
    for (const [frecuencia, dur] of notas) {
      const osc = ac.createOscillator();
      const vol = ac.createGain();
      osc.type = forma;
      osc.frequency.value = frecuencia;
      vol.gain.setValueAtTime(0, t);
      vol.gain.linearRampToValueAtTime(VOLUMEN, t + 0.02);
      vol.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(vol).connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
      t += dur * 0.75;
    }
  }

  const acierto = () => sonar([[523.25, 0.12], [783.99, 0.24]]);         // Do5 → Sol5
  const error = () => sonar([[392.0, 0.18], [293.66, 0.28]], 'triangle'); // Sol4 → Re4
  const avance = () => sonar([[880, 0.08]]);                              // La5

  document.addEventListener('ova:quiz-respuesta', e => (e.detail && e.detail.correcta ? acierto : error)());
  document.addEventListener('ova:empar-comprobado', e => {
    const d = e.detail || {};
    (d.total && d.aciertos === d.total ? acierto : error)();
  });
  document.addEventListener('ova:evalquiz-avance', avance);
})();

/* Carátula del video (UCEN-002 D13: pieza propia .uc-video-portada, skin.css)
   ------------------------------------------------------------------
   La carátula es un botón encima del video incrustado. Solo se muestra cuando esta capa
   cargó (clase uc-js en <html>): sin ella el video queda a la vista. Al hacer clic se
   quita y el video arranca (autoplay=1 en el enlace del reproductor; el clic es el gesto
   que el navegador pide). Escucha en el documento: sirve igual en la página única y en
   la multipágina. */
(() => {
  'use strict';
  document.documentElement.classList.add('uc-js');
  document.addEventListener('click', e => {
    const caratula = e.target.closest && e.target.closest('.uc-video-portada');
    if (!caratula) return;
    const marco = caratula.parentElement;
    const video = marco && marco.querySelector('iframe, video');
    caratula.remove();
    if (!video) return;
    if (video.tagName === 'VIDEO') { video.play().catch(() => {}); video.focus(); return; }
    const src = video.getAttribute('src') || '';
    if (src && !/[?&]autoplay=1/.test(src)) video.setAttribute('src', src + (src.includes('?') ? '&' : '?') + 'autoplay=1');
    video.focus();
  });
})();
