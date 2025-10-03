document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginForm');
    if (!loginForm)
        return;
    loginForm.addEventListener('submit', function(e) {
        var _a, _b;
        e.preventDefault();
        var email = (_a = document.getElementById('loginEmail')) === null || _a === void 0 ? void 0 : _a.value;
        var password = (_b = document.getElementById('loginPassword')) === null || _b === void 0 ? void 0 : _b.value;
        fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, password: password })
            })
            .then(function(res) { return res.json(); })
            .then(function(data) {
                if (data.success) {
                    localStorage.setItem('usuarioLogeado', email);
                    window.location.href = 'menu.html';
                } else {
                    alert(data.error || 'Usuario o contraseña incorrectos');
                }
            })
            .catch(function() {
                alert('Error de conexión con el servidor');
            });
    });
});