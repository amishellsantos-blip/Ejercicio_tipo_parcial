window.onload = function () {
    listarEmpleados();
    calcularTotalNomina();
}

var contador = parseInt(localStorage.getItem('contador')) || 0;
const empleado = new Empleado();
let ccActualizar = null;

function crearEmpleado() {
    document.getElementById('agregarEmpleadoH').style.display = 'block';
}

function agregarEmpleado() {
    var encontro = false;

    if (contador > 0) {
        for (var i = 1; i <= contador; i++) {
            const empleadoX = "empleado" + i;
            const empleadoB = JSON.parse(localStorage.getItem(empleadoX));
            if (empleadoB && empleadoB.cc == document.getElementById('ccH').value) {
                encontro = true;
                alert("Este empleado ya se encuentra registrado, por favor agregar nueva CC");
                break;
            }
        }
    }

    if (encontro == false) {
        contador += 1;
        localStorage.setItem('contador', contador);
        empleado.agregarEmpleadoC(contador);
        listarEmpleados();
        calcularTotalNomina();
        cancelarCrear();
    }
}

function listarEmpleados() {
    let tbody = document.getElementById('tablaEmpleadosBody');
    tbody.innerHTML = '';

    for (var i = 1; i <= contador; i++) {
        const emp = JSON.parse(localStorage.getItem("empleado" + i));
        if (emp) {
            let tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${i}</td>
                <td>${emp.cc}</td>
                <td>${emp.nombres} ${emp.apellidos}</td>
                <td>${emp.direccion}</td>
                <td>${emp.email}</td>
                <td>${emp.telefono}</td>
                <td>${emp.sueldoBase}</td>
                <td>${emp.tipoEmpleado}</td>
                <td>${emp.tipoBonificacion}</td>
                <td><button class="btn btn-warning btn-sm" onclick="actualizarEmpleado('${emp.cc}')">Actualizar</button></td>
                <td><button class="btn btn-danger btn-sm" onclick="eliminarEmpleado('${emp.cc}')">Eliminar</button></td>
            `;
            tbody.appendChild(tr);
        }
    }
}

function calcularTotalNomina() {
    let total = 0;
    for (var i = 1; i <= contador; i++) {
        const emp = JSON.parse(localStorage.getItem("empleado" + i));
        if (emp && emp.sueldoBase) {
            total += parseInt(emp.sueldoBase) || 0;
        }
    }
    document.getElementById('totalNomina').innerText = "$" + total.toLocaleString();
}

function buscarEmpleado() {
    let ccBusqueda = document.getElementById('buscarCC').value;
    let divRes = document.getElementById('resultadoBusqueda');
    let encontrado = null;

    for (var i = 1; i <= contador; i++) {
        const emp = JSON.parse(localStorage.getItem("empleado" + i));
        if (emp && emp.cc === ccBusqueda) {
            encontrado = emp;
            break;
        }
    }

    if (encontrado) {
        divRes.innerHTML = `
            <div class="alert alert-success">
                <strong>Empleado encontrado:</strong><br>
                Nombre: ${encontrado.nombres} ${encontrado.apellidos}<br>
                Tipo: ${encontrado.tipoEmpleado}<br>
                Sueldo: $${encontrado.sueldoBase}
            </div>
        `;
    } else {
        divRes.innerHTML = `
            <div class="alert alert-danger">
                Empleado no encontrado.
            </div>
        `;
    }
}

function actualizarEmpleado(cc) {
    for (var i = 1; i <= contador; i++) {
        const emp = JSON.parse(localStorage.getItem("empleado" + i));
        if (emp && emp.cc === cc) {
            document.getElementById('ccH').value = emp.cc;
            document.getElementById('ccH').disabled = true;
            document.getElementById('nombresH').value = emp.nombres;
            document.getElementById('apellidosH').value = emp.apellidos;
            document.getElementById('direccionH').value = emp.direccion;
            document.getElementById('emailH').value = emp.email;
            document.getElementById('telefonoH').value = emp.telefono;
            document.getElementById('sueldoBaseH').value = emp.sueldoBase;
            document.getElementById('tipoEmpleadoH').value = emp.tipoEmpleado;
            document.getElementById('tipoBonificacionH').value = emp.tipoBonificacion;

            document.getElementById('agregarEmpleadoH').style.display = 'block';
            ccActualizar = cc;

            let btnGuardar = document.querySelector('#agregarEmpleadoH .btn-success');
            btnGuardar.innerText = 'Actualizar';
            btnGuardar.setAttribute('onclick', 'guardarActualizacion()');
            break;
        }
    }
}

function guardarActualizacion() {
    for (var i = 1; i <= contador; i++) {
        const emp = JSON.parse(localStorage.getItem("empleado" + i));
        if (emp && emp.cc === ccActualizar) {
            emp.nombres = document.getElementById('nombresH').value;
            emp.apellidos = document.getElementById('apellidosH').value;
            emp.direccion = document.getElementById('direccionH').value;
            emp.email = document.getElementById('emailH').value;
            emp.telefono = document.getElementById('telefonoH').value;
            emp.sueldoBase = document.getElementById('sueldoBaseH').value;
            emp.tipoEmpleado = document.getElementById('tipoEmpleadoH').value;
            emp.tipoBonificacion = document.getElementById('tipoBonificacionH').value;

            localStorage.setItem("empleado" + i, JSON.stringify(emp));
            listarEmpleados();
            calcularTotalNomina();
            cancelarCrear();
            alert("Empleado actualizado correctamente");
            break;
        }
    }
}

function eliminarEmpleado(cc) {
    if (confirm("¿Está seguro de eliminar este empleado?")) {
        for (var i = 1; i <= contador; i++) {
            const emp = JSON.parse(localStorage.getItem("empleado" + i));
            if (emp && emp.cc === cc) {
                localStorage.removeItem("empleado" + i);
                listarEmpleados();
                calcularTotalNomina();
                alert("Empleado eliminado correctamente");
                break;
            }
        }
    }
}

function cancelarCrear() {
    document.getElementById('formEmpleado').reset();
    document.getElementById('ccH').disabled = false;
    document.getElementById('agregarEmpleadoH').style.display = 'none';
    ccActualizar = null;
    let btnGuardar = document.querySelector('#agregarEmpleadoH .btn-success');
    if (btnGuardar) {
        btnGuardar.innerText = 'Guardar';
        btnGuardar.setAttribute('onclick', 'agregarEmpleado()');
    }
}
