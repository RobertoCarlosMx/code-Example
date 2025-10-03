function addRegisterFormListener() {
    var registerForm = document.querySelector('#register form');
    if (!registerForm)
        return;
    if (registerForm._listenerAdded)
        return;
    registerForm._listenerAdded = true;
    registerForm.addEventListener('submit', function (e) {
        var _a, _b, _c, _d;
        e.preventDefault();
        var name = (_a = document.getElementById('registerName')) === null || _a === void 0 ? void 0 : _a.value;
        var email = (_b = document.getElementById('registerEmail')) === null || _b === void 0 ? void 0 : _b.value;
        var password = (_c = document.getElementById('registerPassword')) === null || _c === void 0 ? void 0 : _c.value;
        var confirmPassword = (_d = document.getElementById('registerConfirmPassword')) === null || _d === void 0 ? void 0 : _d.value;
        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }
        var registro = { name: name, email: email, password: password };
        fetch('http://localhost:3000/api/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(registro)
        })
            .then(function (res) { return res.json(); })
            .then(function (data) {
            if (data.success) {
                alert('¡Registro guardado exitosamente!');
                registerForm.reset();
            }
            else {
                alert('Error al registrar: ' + (data.error || 'Desconocido'));
            }
        })
            .catch(function () {
            alert('Error de conexión con el servidor');
        });
    });
}
document.addEventListener('DOMContentLoaded', function () {
    addRegisterFormListener();
    var registerTab = document.getElementById('register-tab');
    if (registerTab) {
        registerTab.addEventListener('shown.bs.tab', function () {
            addRegisterFormListener();
        });
    }
});
