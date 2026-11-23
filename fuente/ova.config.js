/* =========================================================
   CURSO · Catálogo de componentes
   ---------------------------------------------------------
   Cliente:   Universidad Central
   Insumo:    ../insumos/ (DI, figuras, medios, preguntas; ver insumos/LEEME.md)
   Preset visual: ucentral  (ver instituciones/ucentral/INSTITUCION.md)
   Versión template: hibrida

   Maqueta vacía (KIT-002): las pantallas de fuente/contenido/ traen la
   estructura y lo fijo de Universidad Central, y todo texto del curso es un
   hueco data-ova-hueco que se llena con el texto literal del DI. La foto
   de portada también es un hueco hasta que llegue la del curso.
   ========================================================= */

module.exports = {

  brand: {
    // Logo PNG blanco del cliente sobre el azul del menú (D14). Con el menú contraído y en
    // celular va la flor sola. En la versión «clara» la piel pone el logo sobre un bloque azul.
    // Sin nombre: el motor lo escribiría al lado del logo, que ya lo trae.
    name: '',
    sub:  '',
    logo:       'assets/img/logos/uc-logo-menu.png',
    logoMobile: 'assets/img/logos/uc-logo-flor.png',
  },

  course: {
    code:             '',
    name:             'Catálogo de componentes',
    subtitle:         'Plantilla base del recurso educativo',
    duration:         '',
    iso:              '',
    licencia:         '',
    preset:           'ucentral',
    pdf:              '',
    portadaFullBleed: true,
  },

  /* TEXTOS DE LA INTERFAZ · lo que el motor pinta fuera del contenido del curso. `voz` es el tratamiento
     (tú o usted) de los textos que escribe el motor, como los de Relacionar (KIT-016). Es la voz de
     instituciones/ucentral/catalogo.json; tests/voz-curso.test.js avisa si se separan. */
  textos: {
    voz: 'usted',
  },

  /* MENÚ · la estructura RED:
       - `tipo: 'especial'`  → secciones estructurales que tiene toda unidad
                               (inicio, contenido, introducción, conclusión,
                               evaluación, glosario, referencias, créditos). Icono, no número.
       - `tipo: 'tema'`      → contenido temático, numerado 1, 2, 3…
     Las `secciones` con `ancla` aparecen en el menú como sub-ítems y bajan a la
     `.uc-seccion` con ese `id` (único en todo el curso). */
  menu: [
    { id: 'portada',      titulo: 'Inicio',                  tipo: 'especial', icon: 'mdi:home-outline' },
    { id: 'temario',      titulo: 'Contenido de la unidad',  tipo: 'especial', icon: 'mdi:map-outline' },

    { id: 'introduccion', titulo: 'Introducción',            tipo: 'especial', icon: 'mdi:information-variant' },

    /* PLANTILLA BASE: cada tema reúne una familia de componentes del catálogo, generada con
       scripts/generar-plantilla.js. Las familias se suman a medida que la piel las viste (UCEN-001 T5 a T8). */
    { id: 'tema1',        titulo: 'Texto y énfasis',         tipo: 'tema',
      secciones: [ { titulo: 'Subtítulos', ancla: 'subtitulos' },
                   { titulo: 'Listas', ancla: 'listas' },
                   { titulo: 'Tablas', ancla: 'tablas' },
                   { titulo: 'Bloque destacado', ancla: 'bloques-de-texto' },
                   { titulo: 'Descarga', ancla: 'descarga' },
                   { titulo: 'Recursos y enlaces', ancla: 'recursos-y-enlaces' },
                   { titulo: 'Citas', ancla: 'citas' },
                   { titulo: 'Banner destacado', ancla: 'banner-destacado' },
                   { titulo: 'Comparativo', ancla: 'comparativo' },
                   { titulo: 'Bloque de código', ancla: 'bloque-de-codigo' },
                   { titulo: 'Pausa didáctica', ancla: 'pausas-didacticas' } ] },

    { id: 'tema2',        titulo: 'Figuras, video y pódcast', tipo: 'tema',
      secciones: [ { titulo: 'Imagen con leyenda', ancla: 'imagenes-y-figuras' },
                   { titulo: 'Figura pendiente', ancla: 'figura-pendiente' },
                   { titulo: 'Ilustración explicativa', ancla: 'ilustracion-explicativa' },
                   { titulo: 'Video', ancla: 'video' },
                   { titulo: 'Pódcast · con foto', ancla: 'podcast' } ] },

    { id: 'tema3',        titulo: 'Componentes básicos', tipo: 'tema',
      secciones: [ { titulo: 'Acordeón', ancla: 'acordeones' },
                   { titulo: 'Carrusel', ancla: 'carrusel-y-slide' },
                   { titulo: 'Carrusel de fotos', ancla: 'carrusel-de-fotos' },
                   { titulo: 'Slide', ancla: 'slide' },
                   { titulo: 'Pestañas', ancla: 'pestanas' },
                   { titulo: 'Pestañas verticales', ancla: 'pestanas-verticales' },
                   { titulo: 'Botón de ventana modal', ancla: 'ventana-modal' },
                   { titulo: 'Ejemplo de uso del botón de ventana modal - con imagen', ancla: 'ejemplo-boton-ventana-modal' } ] },

    { id: 'tema4',        titulo: 'Componentes de pasos y líneas de tiempo', tipo: 'tema',
      secciones: [ { titulo: 'Acordeón numerado', ancla: 'acordeon-numerado' },
                   { titulo: 'Ruta en zigzag', ancla: 'ruta-en-zigzag' },
                   { titulo: 'Ruta de inicio a meta', ancla: 'ruta-de-inicio-a-meta' },
                   { titulo: 'Slider de pasos', ancla: 'slider-de-pasos' },
                   { titulo: 'Listado de pasos vertical', ancla: 'listado-de-pasos-vertical' },
                   { titulo: 'Listado de pasos con tarjetas', ancla: 'listado-de-pasos-con-tarjetas' },
                   { titulo: 'Línea de tiempo tipo 1', ancla: 'linea-de-tiempo-tipo-1' },
                   { titulo: 'Línea de tiempo tipo 2', ancla: 'linea-de-tiempo-tipo-2' },
                   { titulo: 'Línea de tiempo tipo 3', ancla: 'linea-de-tiempo-tipo-3' } ] },

    /* Conclusión y Glosario: ocultos por defecto, como en las otras instituciones de la RED.
       Sus pantallas siguen en contenido/; para mostrarlas, quite el // de su línea. */
    // { id: 'conclusion',   titulo: 'Conclusión',              tipo: 'especial', icon: 'mdi:flag-outline' },
    { id: 'evaluacion',   titulo: 'Evaluación',              tipo: 'especial', icon: 'mdi:clipboard-check-outline' },
    // { id: 'glosario',     titulo: 'Glosario',                tipo: 'especial', icon: 'mdi:book-open-variant-outline' },
    { id: 'referencias',  titulo: 'Referencias',             tipo: 'especial', icon: 'mdi:bookmark-outline' },
    /* Créditos: pantalla propia después de Referencias (KIT-018), con los cargos y las personas de la
       sección «Créditos» del Word. */
    { id: 'creditos',     titulo: 'Créditos',                tipo: 'especial', icon: 'mdi:account-group-outline' },
  ],

  /* REFERENCIAS · APA literal del DI §Referencias. Estilo de la línea: autor y año sin
     negrilla, título de la obra en cursiva, URL en texto sin hipervínculo. */
  referencias: [],

  creditos: {
    institucion: 'Universidad Central',
  },
};
