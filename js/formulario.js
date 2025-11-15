function guardar() {
    validarCampos();

}

function validarCampos() {
    let nombre = document.getElementById("id_nombre").value;
    

    if (nombre === "") {
        mostrarMensaje('Nombre necesario');
        mostrarAsterisco('id_error_nombre');
        return;

    }

    let apellido = document.getElementById("id_apellido").value;

    if (apellido === "") {
        mostrarMensaje('Nombre necesario');
        mostrarAsterisco('id_error_apellido');
        return;

    }

    let fecha = document.getElementById("id_fecha").value;

    if (fecha === "") {
        mostrarMensaje('Nombre necesario');
        mostrarAsterisco('id_error_fecha');
        return;

    }

    let email = document.getElementById("id_email").value;

    if (email === "") {
        mostrarMensaje('Nombre necesario');
        mostrarAsterisco('id_error_email');
        
        return;

    }

    let password = document.getElementById("id_password").value;
    if (password === "") {
        mostrarMensaje('Nombre necesario');
        mostrarAsterisco('id_error_password');
        return;

    }
}

function mostrarMensaje(msj) {
    let mensaje = document.getElementById('id_msj_error');
    mensaje.innerText = msj;
    mensaje.style.display = "block";

}

function mostrarAsterisco(idElemento) {
    let mensaje = document.getElementById(idElemento).innerText = '*';

}

function limpiarMensajes() {
    let mensaje = document.getElementById('id_msj_error');
    mensaje.innerText = "";
    mensaje.style.display = "none";

    /*quitamos los asteriscos*/
    const erroresAsterisco = document.querySelectorAll('.error_asterisco');
    erroresAsterisco.forEach(e => e.innerText = '');
    

}

function validarEmail(email) {
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(email);
}

