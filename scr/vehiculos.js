// vehiculos.js

// Datos de imágenes y descripciones por tipo de vehículo

const vehiculos = {
  "Compacto": [
    { src: "images/Compacto1.png", desc: "KIA PICANTO\nAño 2016" },
    { src: "images/Compacto2.png", desc: "FORD FIESTA ST\nAño 2015" },
    { src: "images/Compacto3.png", desc: "PEUGEOT 308\nAño 2018" }
  ],
  "Mediano": [
    { src: "images/Mediano1.png", desc: "HONDA CITY CAR\nAño 2017" },
    { src: "images/Mediano2.png", desc: "MERCEDES SLS\nAño 2015" },
    { src: "images/Mediano3.png", desc: "FORD FIESTA ST\nAño 2016" }
  ],
  "Todo Terreno": [
    { src: "images/TodoTerreno1.png", desc: "TOYOTA FJ CRUISER\nAño 2016" },
    { src: "images/TodoTerreno2.png", desc: "TOYOTA Prado\nAño 2018" },
    { src: "images/TodoTerreno3.png", desc: "NISSAN JUKE\nAño 2017" }
  ],
  "Familiar": [
    { src: "images/Familiar1.png", desc: "TOYOTA SIENNA\nAño 2018" },
    { src: "images/Familiar2.png", desc: "DODGE GRAND CARAVANE\nAño 2015" },
    { src: "images/Familiar3.png", desc: "HYUNDAI ELANTRA\nAño 2016" }
  ]
};

let tipoActual = "Compacto";
let imagenActual = 0;

function mostrarTodo() {
  const select = document.getElementById("tipoVehiculo");
  // Detectar tipo por el texto visible del select
  tipoActual = select.options[select.selectedIndex].text;

  // Cargar imágenes inferiores
  for (let i = 0; i < 3; i++) {
    const imgElem = document.getElementById(`img${i+1}`);
    imgElem.src = vehiculos[tipoActual][i].src;
    imgElem.alt = vehiculos[tipoActual][i].desc;
    imgElem.onclick = function() { mostrarImagen(i+1); };
  }

  // Mostrar imagen principal y descripción
  imagenActual = 0;
  actualizarVistaPrincipal();
}

function mostrarImagen(num) {
  imagenActual = num - 1;
  actualizarVistaPrincipal();
}

function actualizarVistaPrincipal() {
  const imgVista = document.getElementById("imgVista");
  const infTCar = document.getElementById("infTCar");
  imgVista.src = vehiculos[tipoActual][imagenActual].src;
  imgVista.alt = vehiculos[tipoActual][imagenActual].desc;
  // Separar modelo y año para mostrar formato solicitado
  const [modelo, anio] = vehiculos[tipoActual][imagenActual].desc.split("\n");
  infTCar.innerHTML = `<b>${modelo}</b><br>${anio}`;
}

// Inicializar al cargar la página
document.addEventListener("DOMContentLoaded", mostrarTodo);
