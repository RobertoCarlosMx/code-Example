document.getElementById('perfilBtn').addEventListener('click', function() {
    const menu = document.getElementById('perfilMenu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

// Opcional: ocultar el menú al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('#perfilBtn') && !e.target.closest('#perfilMenu')) {
        document.getElementById('perfilMenu').style.display = 'none';
    }
});