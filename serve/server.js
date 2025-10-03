"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var cors_1 = require("cors");
var mysql2_1 = require("mysql2");
var app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Configura tu conexión MySQL
var db = mysql2_1.default.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'admin',
    database: 'paginaweb'
});
// Ruta para registrar usuario
app.post('/api/registro', function(req, res) {
    var _a = req.body,
        name = _a.name,
        email = _a.email,
        password = _a.password,
        rol = _a.rol || 'usuario';
    db.query('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)', [name, email, password, rol], function(err, result) {
        if (err)
            return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});
// Editar usuario
app.put('/api/usuarios/:id', function(req, res) {
    var name = req.body.name;
    var email = req.body.email;
    var rol = req.body.rol;
    db.query('UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?', [name, email, rol, req.params.id], function(err, result) {
        if (err)
            return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});
app.listen(3000, function() {
    console.log('Servidor corriendo en http://localhost:3000');
});