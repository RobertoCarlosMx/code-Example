function mostrarUsuarios() {
    const lista = document.getElementById('usuariosList');
    lista.innerHTML = '';
    fetch('http://localhost:3000/api/usuarios')
        .then(res => res.json())
        .then(usuarios => {
            usuarios.forEach(u => {
                const li = document.createElement('li');
                li.className = 'list-group-item d-flex justify-content-between align-items-center';
                li.innerHTML = `
                  <span>${u.nombre} - ${u.email} - ${u.rol || 'usuario'}</span>
                  <div>
                    <button class="btn btn-sm btn-warning" onclick="editarUsuario(${u.id})">Editar</button>
                    <button class="btn btn-sm btn-danger" onclick="eliminarUsuario(${u.id})">Eliminar</button>
                  </div>
                `;
                lista.appendChild(li);
            });
        });
}

document.addEventListener('DOMContentLoaded', mostrarUsuarios);