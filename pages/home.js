let notas;
let mostrarArchivados = false;

let nombreUsuario = sessionStorage.getItem('usuario');
let contraseniaUsuario = sessionStorage.getItem('contraseña');
let spanNombreUsuario = document.getElementById('nombre-usuario-registrado');
spanNombreUsuario.textContent = nombreUsuario;

let divNotas =  document.getElementById("div-notas");

const crearNotaEnCardEnElDom = (nota) => {


    let divCard=  document.createElement("div");
    divCard.classList = "card";
    divCard.style.width = "18rem";

    let divCardBody =document.createElement('div');
    divCardBody.classList = "card-body";

    let h2CardTitle = document.createElement("h2");
    h2CardTitle.classList = "card-title";
    h2CardTitle.textContent = nota.titulo;

    let pCard = document.createElement("p");
    pCard.classList = "card-text";
    pCard.textContent = nota.archivado;
    pCard.textContent = nota.descripcion;

    let buttonCard = document.createElement("button");
    buttonCard.setAttribute("type","button");
    buttonCard.classList = "btn btn-outline-warning";
    if (nota.archivado === false) {
        buttonCard.textContent = "Archivar";
    } else {
        buttonCard.textContent = "Desarchivar";
    }
    buttonCard.addEventListener("click", () => {
        nota.archivado = !nota.archivado ;
        localStorage.setItem('notasGuardadas' + nombreUsuario + contraseniaUsuario, JSON.stringify(notas));
        obtenerNotasLocalStorageYenviarAlDom();
    });

    divNotas.appendChild(divCard);

    divCard.appendChild(divCardBody);

    divCardBody.appendChild(h2CardTitle);
    divCardBody.appendChild(pCard);
    divCardBody.appendChild(buttonCard);
}

const obtenerNotasLocalStorageYenviarAlDom = () => {
    let notasEncontradas= localStorage.getItem("notasGuardadas" + nombreUsuario + contraseniaUsuario);

    if (notasEncontradas === null) {
        notas = [];
    } else {
        notas = JSON.parse(notasEncontradas);
    }

    divNotas.innerHTML = "";

    for (let i = 0; i < notas.length; i++) {
        let nota = notas[i]
        if (nota.archivado === false && mostrarArchivados === false) {
            crearNotaEnCardEnElDom(nota);
        } else {
            if (nota.archivado === true && mostrarArchivados === true) {
                crearNotaEnCardEnElDom(nota);
            }
        }
    }
}

obtenerNotasLocalStorageYenviarAlDom();

let idVariable;
if (notas.length === 0 ) {
    idVariable = 0;
} else {
    idVariable = notas[notas.length - 1].id;
}

let botonGuardar = document.getElementById('boton-guardar');
botonGuardar.addEventListener('click',() => {
    let inputTitulo = document.getElementById("imput-titulo");
    let valorInputTitulo = inputTitulo.value;
    if (valorInputTitulo === "") {
        const divToastMensajeErrorTitulo = document.getElementById('div-toast-mensaje-error-titulo');
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(divToastMensajeErrorTitulo);
        toastBootstrap.show();
        return;
    }
    let textAreaContenido = document.getElementById("textarea-contenido");
    let valorTextarea = textAreaContenido.value;
    if (valorTextarea === "") {
        const divToastMensajeErrorContenido = document.getElementById('div-toast-mensaje-error-contenido');
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(divToastMensajeErrorContenido);
        toastBootstrap.show();
        return;
    }
    idVariable++;
    let nota = {
        id: idVariable, titulo:valorInputTitulo, descripcion:valorTextarea, archivado: false,
    };
    notas.push(nota);
    localStorage.setItem('notasGuardadas' + nombreUsuario + contraseniaUsuario, JSON.stringify(notas));
    let modalCrearNota = document.getElementById('modal-crear-nota');
    const modalInstance = bootstrap.Modal.getInstance(modalCrearNota);
    modalInstance.hide();
    crearNotaEnCardEnElDom(nota);
});

let botonCerrarSesion = document.getElementById('boton-cerrar-sesion');
botonCerrarSesion.addEventListener('click', () => {
   sessionStorage.clear();
   document.location.href="../index.html";
});

let botonArchivado = document.getElementById('boton-archivado');
botonArchivado.addEventListener('click', () => {
    mostrarArchivados = !mostrarArchivados;
    obtenerNotasLocalStorageYenviarAlDom();
    if (mostrarArchivados === true) {
        botonArchivado.textContent = "Inicio";
    } else {
        botonArchivado.textContent = "Archivado";
    }
})