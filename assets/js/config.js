/* =====================================================================
   CONFIGURACIÓN: textos y ajustes
   ===================================================================== */
const CONFIG = {

  // ---------- 1. DATOS PRINCIPALES ----------
  nombre: "Chanchiiiis",
  firma: "Cote",

  // ---------- PÁGINAS DEL SITIO ----------
  tituloRecorrido: "¿Por dónde empezamos?",
  paginas: [
    { archivo: "index.html", menu: "Inicio" },
    { archivo: "pages/carta.html", menu: "Carta", titulo: "La carta", foto: "20.jpeg",
      texto: "Lo que casi nunca digo en voz alta." },
    { archivo: "pages/album.html", menu: "Álbum", titulo: "El álbum", foto: "26.jpeg",
      texto: "45 fotos, de niños a dibujo animado." },
    { archivo: "pages/razones.html", menu: "Razones", titulo: "Las razones", foto: "6.jpeg",
      texto: "Pruebas de que eres la mejor hermana." },
    { archivo: "pages/deseo.html", menu: "Pide un deseo", titulo: "Pide un deseo", foto: "37.jpeg",
      texto: "Hay pastel. Tú pones el soplido." },
  ],

  // ---------- 2. PORTADA ----------
  portada: {
    titulo: "¡Feliz Cumpleaños, {nombre}!",
    subtitulo: "Junté 45 fotitos aprox, y varias cositas escondidas (secretos, tienes que buscarlos). Todo es para ti, te amooo <3.",
    boton: "Empezar el recorrido",
    fotos: ["6-1.jpeg", "17.jpeg", "41.jpeg"],
  },

  // ---------- 3. CARTA ----------
  carta: {
    titulo: "Para ti, {nombre}",
    foto: "20.jpeg",
    parrafos: [
      "No me acuerdo de la vida antes de ti, porque pues cuando vine al mundo ya estabas, desde entonces que no podías pronunciar Jose y me empezaste a decir Cote",
      "Desde pequeñito te he admirado siempre, recuerdo que em kinder te elegí a ti como la persona que más admiro, y a día de hoy, lo sigo haciendo.",
      "Recuerda que eres mucho más fuerte de lo que crees. Muestra suficiente es que estás en el otro lado del mundo cumpliendo y viviendo tus sueños. Estoy muy orgulloso de ti<3",
      "Tarde pero seguro, preparé este regalito para ti con mucho cariño y amor. Antes de seguir, recuerda que siempre que me necesites estoy a una llamada.",
    ],
    despedida: "Te amo muchísisisisisisisisisimo.",
  },

  // ---------- 4. GALERÍA ----------
  galeria: {
    titulo: "45 recuerdos, en orden de aparición",
    texto: "Toca cualquier foto para verla en grande y leer su historia. Algunas esconden algo más si las tocas dos veces seguidas.",
  },

  // ---------- 5. RAZONES (tarjetas que se voltean) ----------
  razones: {
    titulo: "Razones por las que eres la mejor hermana",
    texto: "Dale click a cada tarjeta para darle la vuelta. Solo hay 8 porque la lista completa no cabía ni en todo internet.",
    tarjetas: [
      { emoji: "🫂", frente: "Tus abrazos", dorso: "Arreglan días malos, feos y también los lunes, siempre me abrazaste cuando lo necesitaba." },
      { emoji: "😂", frente: "Tu risa", dorso: "Es tan vacilona que a veces me río sin saber de qué estamos hablando." },
      { emoji: "🧭", frente: "Tu compañía", dorso: "Contigo, ya sea de viaje o en cualquier lado, hasta perderse en una ciudad de las europas es un buen plan." },
      { emoji: "🛟", frente: "Siempre estás", dorso: "Antes de que pida ayuda, ya estás ahí para preguntarme si todo está bien." },
      { emoji: "🙊", frente: "Guardas secretos", dorso: "Sabes mucho, por eso tengo que caerte bien 👀" },
      { emoji: "💡", frente: "Tus consejos", dorso: "Casi siempre tienes razón. Esta es la única, y última vez que lo admito por escrito." },
      { emoji: "👓", frente: "Tu estilo", dorso: "Nadie combina ropa como tú. Nadie. Desde toda cutie y rosadita hasta toda darks dijo el meme." },
      { emoji: "💛", frente: "Eres tú", dorso: "Diay me tocaste como hermana... ehhh jajaja si me dejaran elegir hermana entre todas las del mundo, volvería a pedirte a ti." },
    ],
  },

  // ---------- 6. EASTER EGGS ----------
  // La primera opción de cada pregunta es la correcta: se mezclan al mostrarlas
  secretos: {
    // 1) Tocar varias veces seguidas el título de la portada
    titulo: {
      toques: 5,
      emoji: "👉",
      encabezado: "Nota secreta encontrada jiji",
      texto: "Espero que hayas disfrutado mucho. Que este año nuevo de tu vida esté lleno de ilusiones y sueños cumplidos. Te deseo mucha conviccion para que cumplas todos tus planes, y que tengas mucha salud! Te amo mucho {nombre}!",
      pista: "En Inicio, el título tiene cosquillas, clickeale unas cuantas veces :)",
      pregunta: "¿Por qué me empezaste a decir Cote?",
      opciones: ["Porque no podías pronunciar bien", "Porque lo viste en Pasion de Gavilanes", "Por los chocolates Belgas"],
    },
    // 2) Corona escondida en el pie de página
    cupon: {
      emoji: "🎟️",
      encabezado: "Cupón secreto encontrado",
      texto: "Tú escoges el lugar para que vayamos a comer, yo pago.",
      letraChica: "No canjeable por dinero. No vence. Presentar con cara de cumpleañera.",
      pista: "Toda reina necesita su corona. Busca en Deseo, abajo del todo, bien chiquitica.",
      pregunta: "¿Qué comí cuando estuvimos en Italia?",
      opciones: ["Solo pizza", "De todo", "Caracoles"],
    },
    // 3) Doble toque en fotos con «broma»
    foto: {
      emoji: "📸",
      encabezado: "Secreto encontrado jiji",
      pista: "En el Álbum, algunas fotos hablan si les haces doble click rápido.",
      pregunta: "Qué animal de tamaño humano salió en una foto con nosotros?",
      opciones: ["Un armadillo", "Un pingüino", "Una llama con sombrero"],
    },
    // 4) Botón que se escapa
    favorito: {
      tituloSeccion: "Pregunta preguntosa",
      boton: "¿Quién es la persona a quien más admiro?",
      escapes: [
        "Uy, casi!",
        "Segura que quieres saber?",
        "Es información clasificada",
        "No voy a decir nada",
        "Ok, ok, me rindo. Clickeame",
      ],
      emoji: "👑",
      encabezado: "Esta cuenta por secreto jeje, tú Chanchis, eres tú.",
      texto: " Eres la cabra loca de la familia, eres la más fuerte de todos, lo sabemos desde hace años. Gracias por inspirarme siempre. Te admiro mucho.",
      botonFinal: "Eres tú, {nombre}",
      pista: "En Razones hay un botón que no se deja tocar. No te rindas.",
      pregunta: "Qué pasó una vez que te estaba persiguiendo por la casa?",
      opciones: ["Me prenzaste el dedo con la puerta", "Cayó un meteorito", "Godzilla nos atacó"],
    },
    // 5) Mantener presionado el pastel hasta apagar la vela
    vela: {
      segundos: 1.5,
      tituloSeccion: "Pide un deseo",
      texto: "Esta vela no se apaga con un toquecito. Hay que soplarle un buen rato.",
      mensaje: "Que se te cumpla todo lo que pediste para tu cumple, y si me toca ayudar para que pase, cuenta conmigo siempre.",
      pista: "En Deseo, mantén el dedo sobre el pastel hasta que se apague la vela.",
      pregunta: "Dónde comimos un día en NY, que todo estaba cerrado, y fue carísimo?",
      opciones: ["McDonalds", "Burger King", "Taco Bell"],
    },
    // Contador del pie de página
    contador: "Secretos encontrados: {n} de {total}",
    completo: "¡Los encontraste todos Chanchis :D!",
    botonCerrar: "Volver",
  },

  // ---------- PISTAS ----------
  pistas: {
    boton: "Pistas",
    titulo: "¿Necesitas una pista?",
    texto: "Hay 5 secretos y una pista para cada uno. Para abrirla, responde bien una pregunta.",
    sinMarcar: "Es de marque con X",
    fallos: ["Mmm, no. Inténtalo otra vez.", "¡Me ofendes! Prueba otra.", "Tampoco. Voy a fingir que no vi eso."],
    acierto: "Correcto!",
    repetida: "Tu pista",
    botonResponder: "Responder",
    botonVolver: "Ver todas",
    botonBuscar: "¡A buscarlo!",
    botonCerrar: "Cerrar",
  },

  // ---------- 7. CIERRE ----------
  cierre: {
    titulo: "Gracias por ser mi hermana y aguantarme siempre",
    firma: "Con cariño, {firma}",
    boton: "Celebrar de nuevo",
    aviso: "¡Que vivan tus {años}! Que vieja hey, ya casi 60, eh digo, 30.",
    años: "29 años",
  },

  // ---------- 8. AJUSTES ----------
  confetiAlCargar: true,
  carpetaFotos: "assets/img/",
  coloresConfeti: ["#B84826", "#F08CCB", "#D1EEEC", "#FFFDF8", "#FFB347"],
};
