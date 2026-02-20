let formLogin = document.getElementById('form-login');
let botonEntrar = document.getElementById('boton-entrar');
botonEntrar.addEventListener('click', () => {
    if (!formLogin.checkValidity()) {
        formLogin.classList.add('was-validated');
        return;
    }
    let inputNombre = document.getElementById('input-nombre');
    sessionStorage.setItem('usuario', inputNombre.value);
    let inputContrasenia = document.getElementById('input-contrasenia');
    sessionStorage.setItem('contraseña', inputContrasenia.value);
    document.location.href = "pages/home.html";
});