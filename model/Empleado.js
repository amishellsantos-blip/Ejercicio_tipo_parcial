class Empleado{
    constructor(cc,nombres,apellidos,direccion,email,telefono,sueldoBase,tipoEmpleado,tipoBonificacion){
        this.cc=cc;
        this.nombres=nombres;
        this.apellidos=apellidos;
        this.direccion=direccion;
        this.email=email;
        this.telefono=telefono;
        this.sueldoBase=sueldoBase;
        this.tipoEmpleado=tipoEmpleado;
        this.tipoBonificacion=tipoBonificacion;
    }

    agregarEmpleadoC(contador){
        var ccH=document.getElementById('ccH').value;
        var nombresH=document.getElementById('nombresH').value;
        var apellidosH=document.getElementById('apellidosH').value;
        var direccionH=document.getElementById('direccionH').value;
        var emailH=document.getElementById('emailH').value;
        var telefonoH=document.getElementById('telefonoH').value;
        var sueldoBaseH=document.getElementById('sueldoBaseH').value;
        var tipoEmpleadoH=document.getElementById('tipoEmpleadoH').value;
        var tipoBonificacionH=document.getElementById('tipoBonificacionH').value;
        
        const empleado = new Empleado(ccH,nombresH,apellidosH,direccionH,emailH,
            telefonoH,sueldoBaseH,tipoEmpleadoH,tipoBonificacionH);
            
        const empleadoJSON =JSON.stringify(empleado);
        
        localStorage.setItem('empleado'+contador,empleadoJSON);
    }
}
