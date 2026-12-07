const form = document.getElementById('formularioTenis');

// Función auxiliar para mostrar o limpiar errores en los divs
function mostrarError(idDiv, mensaje) {
    let divError = document.getElementById(idDiv);
    if (mensaje !== "") {
        divError.innerHTML = '<span>' + mensaje + '</span>';
    } else {
        divError.innerHTML = '';
    }
}

// a. Nombre: no debe quedar vacío y máximo 100 caracteres
function validarNombre() {
    let nombre = document.getElementById('form-name').value.trim();
    if (nombre === "") {
        mostrarError('error-name', 'El nombre no debe quedar vacío.');
        return false;
    }
    if (nombre.length > 100) {
        mostrarError('error-name', 'El nombre no debe exceder los 100 caracteres.');
        return false;
    }
    mostrarError('error-name', '');
    return true;
}
// b. E-mail: no debe quedar vacío, formato válido y máximo 50 caracteres
function validarEmail() {
    let email = document.getElementById('form-email').value.trim();
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        mostrarError('error-email', 'La dirección de E-mail no debe quedar vacía.');
        return false;
    }
    if (email.length > 50) {
        mostrarError('error-email', 'El E-mail no debe exceder los 50 caracteres.');
        return false;
    }
    if (!regexEmail.test(email)) {
        mostrarError('error-email', 'Ingresa un formato de E-mail válido.');
        return false;
    }
    mostrarError('error-email', '');
    return true;
}
// c. Número Telefónico: no debe quedar vacío y exactamente 10 dígitos numéricos
function validarTelefono() {
    let telefono = document.getElementById('form-tel').value.trim();
    let regexTel = /^\d{10}$/;

    if (telefono === "") {
        mostrarError('error-tel', 'El número telefónico no debe quedar vacío.');
        return false;
    }
    if (!regexTel.test(telefono)) {
        mostrarError('error-tel', 'El número telefónico debe contener exactamente 10 dígitos.');
        return false;
    }
    mostrarError('error-tel', '');
    return true;
}
// d. Mis tenis son tan feos porque...: opcional, máximo 250 caracteres
function validarHistoria() {
    let historia = document.getElementById('form-story').value;
    if (historia.length > 250) {
        mostrarError('error-story', 'La descripción no puede superar los 250 caracteres (actuales: ' + historia.length + ').');
        return false;
    }
    mostrarError('error-story', '');
    return true;
}
// e. Color: debe estar seleccionado uno por defecto
function validarColor() {
    let colorSeleccionado = document.querySelector('input[name="color"]:checked');
    if (!colorSeleccionado) {
        mostrarError('error-color', 'Debes seleccionar un color.');
        return false;
    }
    mostrarError('error-color', '');
    return true;
}
// f. Características: debe seleccionarse al menos una opción
function validarCaracteristicas() {
    let caracteristicas = document.querySelectorAll('input[name="features[]"]:checked');
    if (caracteristicas.length === 0) {
        mostrarError('error-features', 'Debes seleccionar al menos una característica.');
        return false;
    }
    mostrarError('error-features', '');
    return true;
}
// g. Talla: agregar una opción que diga "seleccionar" y no puede enviarse sin haber seleccionado alguna talla numérica
function validarTalla() {
    let talla = document.getElementById('form-size').value;
    if (talla === "" || talla === "Seleccionar") {
        mostrarError('error-size', 'Debes seleccionar una talla numérica.');
        return false;
    }
    mostrarError('error-size', '');
    return true;
}
// --- EVENTOS onBlur y onFocus (Punto 4) ---
const inputNombre = document.getElementById('form-name');
const inputEmail = document.getElementById('form-email');
const inputTel = document.getElementById('form-tel');
const inputStory = document.getElementById('form-story');

// onBlur: valida en tiempo real cuando el usuario sale del campo
inputNombre.addEventListener('blur', validarNombre);
inputEmail.addEventListener('blur', validarEmail);
inputTel.addEventListener('blur', validarTelefono);
inputStory.addEventListener('blur', validarHistoria);

// onFocus: limpia el mensaje de error cuando el usuario vuelve a enfocar el campo
inputNombre.addEventListener('focus', () => mostrarError('error-name', ''));
inputEmail.addEventListener('focus', () => mostrarError('error-email', ''));
inputTel.addEventListener('focus', () => mostrarError('error-tel', ''));
inputStory.addEventListener('focus', () => mostrarError('error-story', ''));

// --- VALIDACIÓN GENERAL AL ENVIAR EL FORMULARIO ---
form.addEventListener('submit', function(event) {
    // Detenemos siempre el envío por defecto para evaluar todas las reglas
    event.preventDefault();

    let vNombre = validarNombre();
    let vEmail = validarEmail();
    let vTel = validarTelefono();
    let vHistoria = validarHistoria();
    let vColor = validarColor();
    let vCaract = validarCaracteristicas();
    let vTalla = validarTalla();

    // Si absolutamente todas las validaciones son verdaderas, enviamos los datos al servidor
    if (vNombre && vEmail && vTel && vHistoria && vColor && vCaract && vTalla) {
        this.submit();
    } else {
        console.log("Existen errores en el formulario. Por favor, corrígelos.");
    }
});

// Limpiar mensajes de error si el usuario presiona el botón "Restablecer"
form.addEventListener('reset', function() {
    let divsError = document.querySelectorAll('.error-msg');
    divsError.forEach(div => div.innerHTML = '');
});