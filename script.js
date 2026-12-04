
// SERVICIOS DEL SALÓN
const servicios = [
    { nombre: "Manicura", precio: 200 },
    { nombre: "Pedicura", precio: 250 },
    { nombre: "Uñas acrílicas", precio: 450 },
    { nombre: "Decoración de uñas", precio: 150 },
    { nombre: "Mantenimiento de uñas", precio: 300 }
];

// MOSTRAR SERVICIOS
const listaServicios = document.getElementById("lista-servicios");
const selectorServicio = document.getElementById("servicio");

servicios.forEach(function(servicio) {
    const tarjeta = document.createElement("div");

    tarjeta.innerHTML = `
        <h3>${servicio.nombre}</h3>
        <p>Precio: L ${servicio.precio.toFixed(2)}</p>
    `;

    tarjeta.style.padding = "15px";
    tarjeta.style.margin = "10px 0";
    tarjeta.style.border = "1px solid #e5c4d0";
    tarjeta.style.borderRadius = "8px";
    tarjeta.style.backgroundColor = "#fff8fa";

    listaServicios.appendChild(tarjeta);

    const opcion = document.createElement("option");
    opcion.value = servicio.nombre;
    opcion.textContent =
        servicio.nombre + " - L " + servicio.precio.toFixed(2);

    selectorServicio.appendChild(opcion);
});

// CARGAR CITAS GUARDADAS
let citas = JSON.parse(localStorage.getItem("citasGlamour")) || [];

// REGISTRAR CITAS
const formulario = document.getElementById("formulario-cita");
// ESTABLECER LA FECHA MÍNIMA PARA RESERVAR
const campoFecha = document.getElementById("fecha");

const hoy = new Date();

const fechaActual = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, "0"),
    String(hoy.getDate()).padStart(2, "0")
].join("-");

campoFecha.min = fechaActual;

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const servicio = document.getElementById("servicio").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    // VALIDAR FECHA DE LA CITA
const hoy = new Date();

const fechaActual = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, "0"),
    String(hoy.getDate()).padStart(2, "0")
].join("-");

if (fecha < fechaActual) {
    alert("No puedes reservar una cita en una fecha pasada.");
    return;
}

    const horarioOcupado = citas.some(function(cita) {
        return cita.fecha === fecha && cita.hora === hora;
    });

    if (horarioOcupado) {
        alert("Este horario no está disponible.");
        return;
    }

    const servicioElegido = servicios.find(function(item) {
        return item.nombre === servicio;
    });

    if (!servicioElegido) {
        alert("Selecciona un servicio válido.");
        return;
    }

    const nuevaCita = {
        id: Date.now(),
        nombre: nombre,
        telefono: telefono,
        servicio: servicio,
        precio: servicioElegido.precio,
        fecha: fecha,
        hora: hora
    };

    citas.push(nuevaCita);

    guardarCitas();

    alert("¡Tu cita ha sido reservada correctamente!");

    formulario.reset();

    mostrarCitas();
});

// GUARDAR CITAS EN EL NAVEGADOR
function guardarCitas() {
    localStorage.setItem("citasGlamour", JSON.stringify(citas));
}

// MOSTRAR AGENDA

function mostrarCitas() {
    let seccion = document.getElementById("lista-citas");

    if (!seccion) {
        seccion = document.createElement("section");
        seccion.id = "lista-citas";
        document.querySelector("main").appendChild(seccion);
    }

    seccion.innerHTML = `
        <h2>Agenda de citas</h2>
        <input
            type="text"
            id="buscar-cita"
            placeholder="Buscar por nombre de cliente..."
        >
        <div id="resultados-citas"></div>
    `;

    const buscador = document.getElementById("buscar-cita");
    const resultados = document.getElementById("resultados-citas");

    function mostrarResultados() {
        const busqueda = buscador.value.toLowerCase().trim();

        const citasFiltradas = citas
            .filter(function(cita) {
                return cita.nombre.toLowerCase().includes(busqueda);
            })
            .sort(function(a, b) {
                return (a.fecha + a.hora).localeCompare(
                    b.fecha + b.hora
                );
            });

        resultados.innerHTML = "";

        if (citasFiltradas.length === 0) {
            resultados.textContent = "No se encontraron citas.";
            return;
        }

        citasFiltradas.forEach(function(cita) {
            const tarjeta = document.createElement("div");

            tarjeta.style.padding = "15px";
            tarjeta.style.margin = "10px 0";
            tarjeta.style.border = "1px solid #e5c4d0";
            tarjeta.style.borderRadius = "8px";

            const titulo = document.createElement("h3");
            titulo.textContent = cita.nombre;

            const datos = document.createElement("p");
            datos.textContent =
                "Teléfono: " + cita.telefono +
                " | Servicio: " + cita.servicio +
                " | Precio: L " + cita.precio +
                " | Fecha: " + cita.fecha +
                " | Hora: " + cita.hora;

            const editar = document.createElement("button");
            editar.textContent = "Modificar cita";
            editar.style.marginRight = "10px";

            editar.addEventListener("click", function() {
                modificarCita(cita.id);
            });

            const cancelar = document.createElement("button");
            cancelar.textContent = "Cancelar cita";
            cancelar.style.backgroundColor = "#9b4358";

            cancelar.addEventListener("click", function() {
                cancelarCita(cita.id);
            });

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(datos);
            tarjeta.appendChild(editar);
            tarjeta.appendChild(cancelar);

            resultados.appendChild(tarjeta);
        });
    }

    buscador.addEventListener("input", mostrarResultados);

    mostrarResultados();
}


// MODIFICAR UNA CITA
function modificarCita(id) {
    const cita = citas.find(function(item) {
        return item.id === id;
    });

    if (!cita) return;

    const nuevaFecha = prompt(
    
        "Escribe la nueva fecha (AAAA-MM-DD):",
        cita.fecha
    );

    if (nuevaFecha === null) return;

    const nuevaHora = prompt(
        "Escribe la nueva hora (HH:MM):",
        cita.hora
    );

    if (nuevaHora === null) return;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(nuevaFecha) ||
        !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(nuevaHora)) {
        alert("La fecha o la hora no tienen un formato válido.");
        return;
    }

    const horarioOcupado = citas.some(function(item) {
        return item.id !== id &&
            item.fecha === nuevaFecha &&
            item.hora === nuevaHora;
    });

    if (horarioOcupado) {
        alert("Este horario ya está ocupado.");
        return;
    }

    cita.fecha = nuevaFecha;
    cita.hora = nuevaHora;

    guardarCitas();
    mostrarCitas();

    alert("La cita se modificó correctamente.");
}

// CANCELAR UNA CITA
function cancelarCita(id) {
    const confirmar = confirm(
        "¿Estás segura de que deseas cancelar esta cita?"
    );

    if (!confirmar) return;

    citas = citas.filter(function(cita) {
        return cita.id !== id;
    });

    guardarCitas();
    mostrarCitas();

    alert("La cita fue cancelada correctamente.");
}

// MOSTRAR LAS CITAS AL ABRIR LA PÁGINA
mostrarCitas();

