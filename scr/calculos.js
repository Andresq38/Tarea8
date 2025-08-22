// Referencias a elementos del formulario se obtienen dentro de DOMContentLoaded
let fechaRetiro, fechaDevolucion, selectTipoVehiculo, selectSeguro, inputDias, inputTarifaDiaria, inputTotalPagar, selectNacionalidad, btnCalcular, btnGuardar;

// Mostrar mensaje del seguro
function MensajeTipoSeguro() {
    let mensaje = "";
    switch (selectSeguro.value) {
        case "10.45":
            mensaje = "Protección Básica Obligatoria (PBO): Cubre daños al vehículo y terceros. Costo diario $5.45.";
            break;
        case "15.50":
            mensaje = "Protección Extendida de Daños (PED): Cubre PBO + propiedades de terceros, incendio, inundaciones. Costo diario $9.50.";
            break;
        case "18.25":
            mensaje = "Protección Gasto Médicos (PGM): Cubre PED + gastos médicos de ocupantes. Costo diario $11.25.";
            break;
        default:
            mensaje = "Seleccione un tipo de seguro válido.";
            break;
    }
    alert(mensaje);
}

// Calcular días de alquiler
function calcularDias() {
    let inicio = new Date(fechaRetiro.value);
    let fin = new Date(fechaDevolucion.value);

    let diffTime = fin - inicio;
    let diffDays = diffTime / (1000 * 60 * 60 * 24);

    return diffDays;
}

// Calcular y mostrar cotización
function calcularCotizacion() {
    let dias = calcularDias();

    if (isNaN(dias) || dias < 3 || dias > 365) {
        alert("La cantidad de días debe estar entre 3 y 365.");
        return;
    }
    inputDias.value = dias;

    let tarifaVehiculo = parseFloat(selectTipoVehiculo.value);
    let tarifaSeguro = parseFloat(selectSeguro.value);
    let tarifaDiaria = tarifaVehiculo + tarifaSeguro;

    // Descuentos por cantidad de días
    if (dias > 30 && dias < 120) {
        tarifaDiaria *= 0.85;
    } else if (dias >= 120 && dias <= 365) {
        tarifaDiaria *= 0.75;
    }

    let cca3 = selectNacionalidad.value;

    fetch(`https://restcountries.com/v3.1/alpha?codes=${cca3}`)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error al obtener región: ${res.status}`);
            }
            return res.json();
        })
        .then(data => {
            let region = data[0]?.region || "";
            let descuentoRegion = 0;

            if (region === "Americas" || region === "Europe") {
                descuentoRegion = 0.10;
            } else if (region === "Africa") {
                descuentoRegion = 0.05;
            }

            inputTarifaDiaria.value = "$" + tarifaDiaria.toFixed(2);

            let totalPagar = tarifaDiaria * dias;
            totalPagar -= totalPagar * descuentoRegion;

            inputTotalPagar.value = "$" + totalPagar.toFixed(2);
        })
        .catch(err => {
            console.error(err);
            alert("No se pudo obtener la región para calcular descuento regional.");
            // Mostrar cálculo sin descuento regional en caso de error
            inputTarifaDiaria.value = "$" + tarifaDiaria.toFixed(2);
            inputTotalPagar.value = "$" + (tarifaDiaria * dias).toFixed(2);
        });
}

// Guardar cotización en localStorage
function guardarCotizacion() {
    let cotizacion = {
        fechaRetiro: fechaRetiro.value,
        fechaDevolucion: fechaDevolucion.value,
        pais: selectNacionalidad.value,
        tipoVehiculo: selectTipoVehiculo.value,
        seguro: selectSeguro.value,
        dias: inputDias.value,
        tarifaDiaria: inputTarifaDiaria.value,
        totalPagar: inputTotalPagar.value
    };
    localStorage.setItem("ultimaCotizacion", JSON.stringify(cotizacion));
    alert("Cotización guardada correctamente.");
}

// Mostrar última cotización
function mostrarUltimaCotizacion() {
    let datos = localStorage.getItem("ultimaCotizacion");
    if (datos) {
        let c = JSON.parse(datos);
        fechaRetiro.value = c.fechaRetiro;
        fechaDevolucion.value = c.fechaDevolucion;
        selectNacionalidad.value = c.pais;
        selectTipoVehiculo.value = c.tipoVehiculo;
        selectSeguro.value = c.seguro;
        inputDias.value = c.dias;
        inputTarifaDiaria.value = c.tarifaDiaria;
        inputTotalPagar.value = c.totalPagar;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Obtener referencias a los elementos del formulario
    fechaRetiro = document.querySelector("input[name='fechaRetiro']");
    fechaDevolucion = document.querySelector("input[name='fechadevolucion']");
    selectTipoVehiculo = document.getElementById("tipoVehiculo");
    selectSeguro = document.getElementById("seguro");
    inputDias = document.querySelector("input[name='dias']");
    inputTarifaDiaria = document.querySelector("input[name='td']");
    inputTotalPagar = document.querySelector("input[name='totalPagar']");
    selectNacionalidad = document.getElementById("nacionalidad");
    btnCalcular = document.querySelector("input[value='Calcular']");
    btnGuardar = document.querySelector("input[value='Guardar']");

    mostrarUltimaCotizacion();
    if (btnCalcular) {
        btnCalcular.addEventListener("click", calcularCotizacion);
    }
    if (btnGuardar) {
        btnGuardar.addEventListener("click", guardarCotizacion);
    }
    // Mensaje seguro al hacer click en la etiqueta
    const lblSeguro = document.getElementById("lblSeguro");
    if (lblSeguro) {
        lblSeguro.addEventListener("click", MensajeTipoSeguro);
    }
});
