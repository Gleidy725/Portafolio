/* ----------  Quién soy ---------- */
const correoElectronico = "gleidy725@gmail.com";
const anioDeNacimiento = 2003;
const fraseDeBienvenida = "ideas que se vuelven webs que funcionan";
const palabrasQueCambian = ["JAVA :)", "Spring :)", "SQL :)", "web :)"];

// Muestra un mensaje pequeño abajo a la derecha (toast de Bootstrap)
function mostrarAviso(mensaje) {
  document.getElementById("aviso-mensaje").textContent = mensaje;
  const aviso = new bootstrap.Toast(document.getElementById("aviso"), { delay: 2200 });
  aviso.show();
}

// Lanza emojis que salen en todas direcciones desde un punto de la pantalla
function lanzarConfeti(posicionX, posicionY, cantidad) {
  const emojis = ["🌸", "⭐", "✨", "💜", "🌼"];
  for (let numero = 0; numero < cantidad; numero++) {
    const confeti = document.createElement("span");
    confeti.className = "confeti";
    confeti.textContent = emojis[numero % emojis.length];
    confeti.style.left = posicionX + "px";
    confeti.style.top = posicionY + "px";
    confeti.style.setProperty("--destino-x", (Math.random() * 200 - 100) + "px");
    confeti.style.setProperty("--destino-y", (Math.random() * 200 - 100) + "px");
    confeti.style.setProperty("--giro", (Math.random() * 500 - 250) + "deg");
    document.body.appendChild(confeti);
    setTimeout(function () { confeti.remove(); }, 1000); // se borra al terminar
  }
}

// Permite arrastrar un elemento con el mouse o el dedo.
function hacerArrastrable(elemento, grados, alHacerClic) {
  let desplazamientoX = 0;
  let desplazamientoY = 0;
  let inicioX = 0;
  let inicioY = 0;
  let estaArrastrando = false;
  let semovio = false;

  elemento.addEventListener("pointerdown", function (evento) {
    estaArrastrando = true;
    semovio = false;
    inicioX = evento.clientX - desplazamientoX;
    inicioY = evento.clientY - desplazamientoY;
    elemento.classList.add("siendo-arrastrada");
    elemento.setPointerCapture(evento.pointerId); // sigue al puntero aunque salga del elemento
  });

  elemento.addEventListener("pointermove", function (evento) {
    if (!estaArrastrando) return;
    semovio = true;
    desplazamientoX = evento.clientX - inicioX;
    desplazamientoY = evento.clientY - inicioY;
    elemento.style.transform =
      "translate(" + desplazamientoX + "px," + desplazamientoY + "px) rotate(" + grados + "deg)";
  });

  elemento.addEventListener("pointerup", function () {
    estaArrastrando = false;
    elemento.classList.remove("siendo-arrastrada");
    if (!semovio && alHacerClic) alHacerClic();
  });
}


// Frase se escribe letra por letra
const textoFrase = document.getElementById("frase-escribiendose");
let letrasEscritas = 0;
const temporizadorEscritura = setInterval(function () {
  letrasEscritas++;
  textoFrase.textContent = fraseDeBienvenida.slice(0, letrasEscritas);
  if (letrasEscritas >= fraseDeBienvenida.length) clearInterval(temporizadorEscritura);
}, 55);

// Al hacer clic en "JAVA :)" cambia la palabra
const botonPalabra = document.getElementById("palabra-cambiante");
let posicionPalabraActual = 0;
botonPalabra.addEventListener("click", function (evento) {
  posicionPalabraActual = (posicionPalabraActual + 1) % palabrasQueCambian.length;
  botonPalabra.textContent = palabrasQueCambian[posicionPalabraActual];
  lanzarConfeti(evento.clientX, evento.clientY, 8);
});

// Estrella con confeti
document.getElementById("estrella-inicio").addEventListener("click", function (evento) {
  lanzarConfeti(evento.clientX, evento.clientY, 22);
});

//Las polaroids del inicio se pueden arrastrar
const polaroidsDelInicio = document.querySelectorAll(".arrastrable");
polaroidsDelInicio.forEach(function (polaroid) {
  hacerArrastrable(polaroid, polaroid.dataset.rotacion);
});

// La mancha lila se mueve un poco con el mouse
const manchaLila = document.getElementById("mancha-lila");
document.getElementById("inicio").addEventListener("mousemove", function (evento) {
  const movimientoX = (evento.clientX / window.innerWidth - 0.5) * -20;
  const movimientoY = (evento.clientY / window.innerHeight - 0.5) * -20;
  manchaLila.style.transform = "translate(" + movimientoX + "px," + movimientoY + "px)";
});

// Interactividad de las cintas rosadas
const cintas = document.querySelectorAll(".cinta-contenido");
cintas.forEach(function (cinta) {
  const contenidoOriginal = cinta.innerHTML;
  cinta.innerHTML = contenidoOriginal.repeat(6);
});

/* ---------- SOBRE MÍ ---------- */

// Edad calculada automáticamente
const anioActual = new Date().getFullYear();
document.getElementById("edad-perfil").textContent = (anioActual - anioDeNacimiento) + " años";

// Al hacer clic en una polaroid, se voltea
const polaroidsSobreMi = document.querySelectorAll(".polaroid-sobre-mi");
polaroidsSobreMi.forEach(function (polaroid) {
  polaroid.addEventListener("click", function () {
    polaroid.classList.toggle("volteada");
  });
});

/* ---------- HERRAMIENTAS ---------- */
const nombreHerramienta = document.getElementById("herramienta-nombre");
const descripcionHerramienta = document.getElementById("herramienta-descripcion");
const rellenoNivel = document.getElementById("herramienta-nivel-relleno");
const textoNivel = document.getElementById("herramienta-nivel-texto");
const todasLasHerramientas = document.querySelectorAll(".herramienta");

todasLasHerramientas.forEach(function (herramienta) {
  //Girar las cartas
  function mostrarInformacion() {
    todasLasHerramientas.forEach(function (otra) { otra.classList.remove("herramienta-elegida"); });
    herramienta.classList.add("herramienta-elegida");
    nombreHerramienta.textContent = herramienta.dataset.nombre;
    descripcionHerramienta.textContent = herramienta.dataset.descripcion;
    rellenoNivel.style.width = herramienta.dataset.nivel + "%";
    textoNivel.textContent = "nivel: " + herramienta.dataset.nivel + "%";
    const caja = herramienta.getBoundingClientRect();
    lanzarConfeti(caja.left + caja.width / 2, caja.top, 6);
  }
  hacerArrastrable(herramienta, 0, mostrarInformacion);
});

/* ---------- PROYECTOS ---------- */
const ventanaProyecto = new bootstrap.Modal(document.getElementById("modal-proyecto"));
const tarjetasDeProyecto = document.querySelectorAll(".tarjeta-proyecto");

tarjetasDeProyecto.forEach(function (tarjeta) {
  tarjeta.addEventListener("click", function () {
    document.getElementById("modal-titulo").textContent = tarjeta.dataset.titulo;
    document.getElementById("modal-emoji").textContent = tarjeta.dataset.emoji;
    document.getElementById("modal-descripcion").textContent = tarjeta.dataset.descripcion;
    document.getElementById("modal-enlace-codigo").href = tarjeta.dataset.enlaceCodigo;
    document.getElementById("modal-enlace-demo").href = tarjeta.dataset.enlaceDemo;

    const contenedorEtiquetas = document.getElementById("modal-etiquetas");
    contenedorEtiquetas.innerHTML = "";
    const listaEtiquetas = tarjeta.dataset.etiquetas.split(",");
    listaEtiquetas.forEach(function (nombreEtiqueta) {
      const etiqueta = document.createElement("span");
      etiqueta.className = "etiqueta-tecnologia";
      etiqueta.textContent = nombreEtiqueta;
      contenedorEtiquetas.appendChild(etiqueta);
    });

    ventanaProyecto.show();
  });
});

/* ---------- CONTACTO ---------- */
document.getElementById("correo-visible").textContent = correoElectronico;

// En celular no existe "pasar el cursor", así que el clic abre/cierra el sobre
const sobreDeContacto = document.getElementById("sobre-contacto");
sobreDeContacto.addEventListener("click", function () {
  sobreDeContacto.classList.toggle("abierto");
});

// Copiar el correo al portapapeles
document.getElementById("boton-copiar-correo").addEventListener("click", function (evento) {
  navigator.clipboard.writeText(correoElectronico).then(function () {
    mostrarAviso("Correo copiado ✨");
  });
  lanzarConfeti(evento.clientX, evento.clientY, 10);
});

document.getElementById("boton-cv").addEventListener("click", function (evento) {
  lanzarConfeti(evento.clientX, evento.clientY, 16);
});

/* ---------- NAVBAR LATERAL Y BARRA DE PROGRESO ---------- */
const enlacesDelMenu = document.querySelectorAll(".enlace-menu");
const seccionesDeLaPagina = document.querySelectorAll(".seccion");
const barraDeProgreso = document.getElementById("barra-progreso");

// Se ejecuta cada vez que se hace scroll
window.addEventListener("scroll", function () {
  // Barra de progreso
  const alturaTotalDeScroll = document.documentElement.scrollHeight - window.innerHeight;
  barraDeProgreso.style.width = (window.scrollY / alturaTotalDeScroll * 100) + "%";

  // Menú: Se marca la sección que está en la mitad de la pantalla
  const mitadDePantalla = window.scrollY + window.innerHeight / 2;
  seccionesDeLaPagina.forEach(function (seccion) {
    const empiezaAntes = seccion.offsetTop <= mitadDePantalla;
    const terminaDespues = seccion.offsetTop + seccion.offsetHeight > mitadDePantalla;
    if (empiezaAntes && terminaDespues) {
      enlacesDelMenu.forEach(function (enlace) {
        const esLaSeccionActual = enlace.getAttribute("href") === "#" + seccion.id;
        enlace.classList.toggle("seccion-actual", esLaSeccionActual);
      });
    }
  });
});

enlacesDelMenu.forEach(function (enlace) { new bootstrap.Tooltip(enlace); });

/* ----------  COLORES QUE SIGUEN AL MOUSE ---------- */
const coloresDeDestello = ["#FFC8DC", "#BFEAD6", "#D9CCFF", "#FFEFA8"];
let momentoDelUltimoDestello = 0;

document.addEventListener("mousemove", function (evento) {
  const ahora = Date.now();
  if (ahora - momentoDelUltimoDestello < 50) return; // máximo uno cada 50 ms
  momentoDelUltimoDestello = ahora;

  const destello = document.createElement("span");
  destello.className = "destello";
  destello.style.left = evento.clientX + "px";
  destello.style.top = evento.clientY + "px";
  destello.style.background = coloresDeDestello[Math.floor(Math.random() * coloresDeDestello.length)];
  document.body.appendChild(destello);
  setTimeout(function () { destello.remove(); }, 700);
});
