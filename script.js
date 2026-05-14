// 1. Generar encabezado de días (01 al 31) al cargar
const filaDias = document.getElementById('filaDias');
if (filaDias && filaDias.children.length === 1) { // Evita duplicar si ya existen
    for (let i = 1; i <= 31; i++) {
        let th = document.createElement('th');
        th.innerText = i < 10 ? `0${i}` : i;
        th.style.minWidth = "60px";
        filaDias.appendChild(th);
    }
}

// 2. Función principal para crear la fila del empleado
function agregarOActualizar() {
    const nombre = document.getElementById('nombre').value.toUpperCase();
    if (!nombre) { alert("Escribe el nombre del empleado"); return; }

    const tbody = document.getElementById('cuerpoTabla');
    const fila = document.createElement('tr');

    // Columna de Nombre
    let tdNombre = document.createElement('td');
    tdNombre.className = "fix-col";
    tdNombre.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <span>${nombre}</span>
            <button onclick="this.closest('tr').remove()" style="color:red; border:none; background:none; cursor:pointer; font-weight:bold;">X</button>
        </div>`;
    fila.appendChild(tdNombre);

    // Crear 31 celdas vacías
    for (let i = 1; i <= 31; i++) {
        let td = document.createElement('td');
        td.innerText = "-";
        fila.appendChild(td);
    }

    tbody.appendChild(fila);
    document.getElementById('nombre').value = ""; // Limpiar input
}

// 3. LA SOLUCIÓN AL CLIC: Escuchar clics en TODA la tabla
document.getElementById('tablaMaestra').addEventListener('click', function(e) {
    // Verificamos que lo que se clickeó fue una celda (TD) y no sea la del nombre
    const celda = e.target;
    if (celda.tagName === 'TD' && !celda.classList.contains('fix-col')) {
        asignarTurnoACelda(celda);
    }
});

// ... (manten el código anterior de generar días y agregarOActualizar)

// NUEVA FUNCIÓN: Limpiar toda la tabla
function limpiarTablaCompleta() {
    if (confirm("¿Estás seguro de que quieres borrar TODA la programación del mes? Esta acción no se puede deshacer.")) {
        document.getElementById('cuerpoTabla').innerHTML = "";
        localStorage.removeItem('datosTurnos'); // Borra también el guardado
        alert("Tabla limpia.");
    }
}

function asignarTurnoACelda(celda) {
    const estado = document.getElementById('estadoTurno').value;
    const entrada = document.getElementById('entrada').value;
    const salida = document.getElementById('salida').value;

    // 1. Limpiar TODAS las clases y estilos previos antes de aplicar el nuevo
    celda.className = ""; 
    celda.style.backgroundColor = "";
    celda.style.color = "";

    if (estado === "BORRAR") {
        celda.innerText = "-";
        celda.style.color = "#ccc";
    } else if (estado === "horario") {
        if (!entrada || !salida) {
            alert("Selecciona horas de entrada y salida");
            return;
        }
        celda.innerText = `${entrada} - ${salida}`;
        celda.style.color = "black";
    } else {
        // 2. Aplicar el nombre del estado como texto
        celda.innerText = estado;
        
        // 3. Aplicar la clase de color automáticamente
        // Convertimos "DIA DE LA FAMILIA" -> "dia-de-la-familia"
        const claseColor = estado.toLowerCase().replace(/\s+/g, '-');
        celda.classList.add(claseColor);
    }
}

// ... (asegúrate de mantener el EventListener que pusimos antes para que los clics funcionen)

// 4. Guardar y Cargar
function guardarProgreso() {
    const cuerpo = document.getElementById('cuerpoTabla').innerHTML;
    localStorage.setItem('datosTurnos', cuerpo);
    alert("✅ Cambios guardados correctamente.");
}

window.onload = function() {
    const guardado = localStorage.getItem('datosTurnos');
    if (guardado) {
        document.getElementById('cuerpoTabla').innerHTML = guardado;
    }
};

// 1. Función para cambiar el nombre del mes en el título
function cambiarMes() {
    const nuevoMes = document.getElementById('inputMes').value.toUpperCase();
    if (nuevoMes !== "") {
        document.getElementById('tituloMes').innerText = `PROGRAMACIÓN INSPECCIÓN Y RIESGOS - MES: ${nuevoMes}`;
    } else {
        alert("Por favor escribe un mes válido.");
    }
}

// 2. Modificar Guardado para incluir el título
function guardarProgreso() {
    const cuerpo = document.getElementById('cuerpoTabla').innerHTML;
    const titulo = document.getElementById('tituloMes').innerText;
    
    localStorage.setItem('datosTurnos', cuerpo);
    localStorage.setItem('tituloGuardado', titulo); // Guardamos el nombre del mes
    
    alert("✅ Programación y mes guardados correctamente.");
}

// 3. Modificar la Carga inicial (window.onload)
window.onload = function() {
    // Cargar la tabla
    const guardado = localStorage.getItem('datosTurnos');
    if (guardado) {
        document.getElementById('cuerpoTabla').innerHTML = guardado;
    }
    
    // Cargar el título del mes
    const tituloGuardado = localStorage.getItem('tituloGuardado');
    if (tituloGuardado) {
        document.getElementById('tituloMes').innerText = tituloGuardado;
    }
};

