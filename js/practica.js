function guardar() {
    validarCampos();
}

function validarCampos() {
    let nombre = document.getElementById("id_nombre").value;

    if (nombre === "") {
        mostrarMensaje('Nombre necesario');
        return;
    }
}

function mostrarMensaje(msj) {
    let mensaje = document.getElementById('id_msj_error');
    mensaje.innerText = msj;
    mensaje.style.display = "block";

}