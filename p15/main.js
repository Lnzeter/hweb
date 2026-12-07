document.addEventListener('DOMContentLoaded', function() {
    let form = document.getElementById('formularioTenis');
    let divErrores = document.getElementById('errores');
    let inputTel = document.getElementById('form-tel');

    // Eventos onBlur y onFocus requeridos para la práctica
    if (inputTel) {
        inputTel.addEventListener('blur', function() {
            let regexTel = /^\d{10}$/;
            if (!regexTel.test(this.value.trim())) {
                this.classList.add('input-error');
            } else {
                this.classList.remove('input-error');
            }
        });

        inputTel.addEventListener('focus', function() {
            this.classList.remove('input-error');
        });
    }

    // Funciones individuales de validación (reglas a-g)
    function validarNombre() {
        let input = document.getElementById('form-name');
        let valor = input ? input.value.trim() : '';
        return valor !== '' && valor.length <= 100;
    }

    function validarEmail() {
        let input = document.getElementById('form-email');
        let valor = input ? input.value.trim() : '';
        let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return valor !== '' && valor.length <= 50 && regexEmail.test(valor);
    }

    function validarTelefono() {
        let input = document.getElementById('form-tel');
        let valor = input ? input.value.trim() : '';
        let regexTel = /^\d{10}$/;
        return valor !== '' && regexTel.test(valor);
    }

    function validarHistoria() {
        let input = document.getElementById('form-story');
        let valor = input ? input.value.trim() : '';
        return valor.length <= 250;
    }

    function validarColor() {
        let color = document.querySelector('input[name="color"]:checked');
        return color !== null;
    }

    function validarCaracteristicas() {
        let seleccionados = document.querySelectorAll('input[name="features[]"]:checked');
        return seleccionados.length > 0;
    }

    function validarTalla() {
        let select = document.getElementById('form-size');
        return select && select.value !== '';
    }

    // Manejo del evento Submit interceptando con preventDefault
    if (form) {
        form.addEventListener('submit', function(event) {
            // Prevenir el envío por defecto para hacer la validación local primero
            event.preventDefault();

            let errores = [];

            if (!validarNombre()) {
                errores.push('El campo Nombre es obligatorio y debe tener máximo 100 caracteres.');
            }
            if (!validarEmail()) {
                errores.push('El campo E-mail es obligatorio (máximo 50 caracteres y con formato válido).');
            }
            if (!validarTelefono()) {
                errores.push('El Teléfono es obligatorio y debe tener exactamente 10 dígitos.');
            }
            if (!validarHistoria()) {
                errores.push('La historia no debe exceder los 250 caracteres.');
            }
            if (!validarColor()) {
                errores.push('Debes seleccionar un color por defecto.');
            }
            if (!validarCaracteristicas()) {
                errores.push('Debes seleccionar al menos una característica.');
            }
            if (!validarTalla()) {
                errores.push('Debes seleccionar una talla numérica.');
            }

            // Despliegue de errores o envío del formulario
            if (errores.length > 0) {
                let htmlMensajes = '<strong>Por favor corrige los siguientes errores:</strong><ul>';
                for (let i = 0; i < errores.length; i++) {
                    htmlMensajes += '<li>' + errores[i] + '</li>';
                }
                htmlMensajes += '</ul>';

                divErrores.innerHTML = htmlMensajes;
                divErrores.style.display = 'block';
                divErrores.removeAttribute('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                divErrores.style.display = 'none';
                divErrores.innerHTML = '';
                // Si todo está correcto, se envía al servidor
                this.submit();
            }
        });
    }
});