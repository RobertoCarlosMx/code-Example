// Ejemplo de artículos (puedes reemplazar por datos reales)
const articulos = [
    { nombre: "Camisa", precio: 250 },
    { nombre: "Pantalón", precio: 400 },
    { nombre: "Zapatos", precio: 600 },
    { nombre: "Gorra", precio: 150 }
];

document.addEventListener('DOMContentLoaded', () => {
    // Búsqueda de artículos
    document.getElementById('buscarBtn').addEventListener('click', () => {
        const query = document.getElementById('busqueda').value.toLowerCase();
        const resultados = articulos.filter(a => a.nombre.toLowerCase().includes(query));
        const resultadosList = document.getElementById('resultados');
        resultadosList.innerHTML = '';
        resultados.forEach(a => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = `${a.nombre} - $${a.precio}`;
            resultadosList.appendChild(li);
        });
        if (resultados.length === 0) {
            resultadosList.innerHTML = '<li class="list-group-item">No se encontraron artículos.</li>';
        }
    });

    const usuarioLogeado = localStorage.getItem('usuarioLogeado');
    if (usuarioLogeado === 'robertoadmin@gmail.com') {
        document.getElementById('usuariosMenuItem').style.display = 'block';
    }
});

// Función para eliminar usuario
function eliminarUsuario(id) {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
        fetch(`http://localhost:3000/api/usuarios/${id}`, {
                method: 'DELETE'
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert('Usuario eliminado correctamente');
                    document.getElementById('mostrarUsuariosBtn').click();
                } else {
                    alert('Error al eliminar usuario');
                }
            });
    }
}

// Función para editar usuario (abre el modal)
function editarUsuario(id) {
    fetch(`http://localhost:3000/api/usuarios`)
        .then(res => res.json())
        .then(usuarios => {
            const usuario = usuarios.find(u => u.id === id);
            if (!usuario) return alert('Usuario no encontrado');

            document.getElementById('editarId').value = usuario.id;
            document.getElementById('editarNombre').value = usuario.nombre;
            document.getElementById('editarEmail').value = usuario.email;
            document.getElementById('editarRol').value = usuario.rol || 'usuario';

            const modal = new bootstrap.Modal(document.getElementById('editarUsuarioModal'));
            modal.show();
        });
}

// Función para guardar cambios de usuario (actualiza el usuario)
document.getElementById('formEditarUsuario').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('editarId').value;
    const name = document.getElementById('editarNombre').value;
    const email = document.getElementById('editarEmail').value;
    const rol = document.getElementById('editarRol').value;
    fetch(`http://localhost:3000/api/usuarios/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, rol })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert('Usuario actualizado correctamente');
                document.getElementById('mostrarUsuariosBtn').click();
                bootstrap.Modal.getInstance(document.getElementById('editarUsuarioModal')).hide();
            } else {
                alert('Error al actualizar usuario');
            }
        });
});