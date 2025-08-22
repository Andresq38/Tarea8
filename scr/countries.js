// =======================
// countries.js
// =======================
// Este script se encarga de:
// 1. Consumir la API de países para llenar el <select> de nacionalidad.
// 2. Preseleccionar el país guardado en localStorage o "CRI" (Costa Rica) si no hay guardado.

// URL del API para obtener todos los países (incluye traducciones)
const apiURL = "https://restcountries.com/v3.1/all?fields=name,cca3,region,translations";

// La referencia al select se obtiene solo dentro del DOMContentLoaded


// Llamar a la función al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const selectNacionalidad = document.getElementById("nacionalidad");
    if (!selectNacionalidad) return;
    // Modifico cargarPaises para recibir el select como argumento
    function cargarPaises() {
        fetch(apiURL)
            .then(response => response.json())
            .then(data => {
                data.sort((a, b) => {
                    const nombreA = a.translations?.spa?.common || a.name.common;
                    const nombreB = b.translations?.spa?.common || b.name.common;
                    return nombreA.localeCompare(nombreB);
                });

                let paisGuardado = localStorage.getItem("paisSeleccionado");
                if (!paisGuardado) {
                    paisGuardado = "CRI";
                }

                data.forEach(pais => {
                    let opcion = document.createElement("option");
                    opcion.value = pais.cca3;
                    let nombrePais = pais.translations?.spa?.common || pais.name.common;
                    opcion.textContent = nombrePais;
                    if (pais.cca3 === paisGuardado) {
                        opcion.selected = true;
                    }
                    selectNacionalidad.appendChild(opcion);
                });
            })
            .catch(error => {
                console.error("Error cargando países:", error);
            });
    }
    cargarPaises();
    selectNacionalidad.addEventListener("change", () => {
        localStorage.setItem("paisSeleccionado", selectNacionalidad.value);
    });
});
