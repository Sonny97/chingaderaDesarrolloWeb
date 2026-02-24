const formularioContacto = document.getElementById('formularioContacto');
const listarUsuarios = document.getElementById('listarUsuarios');

usuario = {
    nombre: '',
    email: '',
    mensaje: ''
}

let usuarios = [
    {
        nombre: 'Juan Pérez',
        email: 'juanito',
        mensaje: 'Hola, este es un mensaje de prueba.'
    },
    {
        nombre: 'Pedro',
        email: 'juanito',
        mensaje: 'Hola, este es un mensaje de prueba.'
    }
]

listarUsuarios.addEventListener('click', function() {
    const listaUsuarios = document.getElementById('listaUsuarios');

    listaUsuarios.innerHTML = '';
    usuarios.forEach(usuario => {
        const li = document.createElement('li');
        li.innerHTML = `Nombre: ${usuario.nombre} 
Email: ${usuario.email}
Mensaje: ${usuario.mensaje}`;
        listaUsuarios.appendChild(li);
    });
});



formularioContacto.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();


    let esValido = true;

    if (nombre.length < 3) {
        console.log('Error: El nombre debe tener al menos 3 caracteres');
        esValido = false;
    }


    if (mensaje.length < 10) {
        console.log('Error: El mensaje debe tener al menos 10 caracteres');
        esValido = false;
    }

    if (esValido) {
        console.log('Formulario enviado:', {
            nombre: nombre,
            email: email,
            mensaje: mensaje
        });
        formularioContacto.reset();
    }

    usuario.nombre = nombre;
    usuario.email = email;
    usuario.mensaje = mensaje;

    usuarios.push(usuario);
});

 