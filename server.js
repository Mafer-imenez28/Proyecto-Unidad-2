
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./comida.db');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// CONFIGURACIÓN DE LAS 3 ENTIDADES
db.serialize(() => {
    // 1. Categorías
    db.run("CREATE TABLE IF NOT EXISTS categorias (id INTEGER PRIMARY KEY, nombre TEXT)");
    // 2. Platillos
    db.run("CREATE TABLE IF NOT EXISTS platillos (id INTEGER PRIMARY KEY, nombre TEXT, precio REAL, cat_id INTEGER)");
    // 3. Pedidos
    db.run("CREATE TABLE IF NOT EXISTS pedidos (id INTEGER PRIMARY KEY, cliente TEXT, platillo_id INTEGER)");

    // Datos iniciales para que no esté vacía
    db.run("INSERT OR IGNORE INTO categorias (id, nombre) VALUES (1, 'Postres'), (2, 'Bebidas')");
    db.run("INSERT OR IGNORE INTO platillos (id, nombre, precio, cat_id) VALUES (1, 'Pastel de Café', 45, 1), (2, 'Capuchino', 35, 2)");
});

// Ruta para guardar el pedido desde el formulario
app.post('/enviar-pedido', (req, res) => {
    const { nombre_cliente, id_platillo } = req.body;
    db.run("INSERT INTO pedidos (cliente, platillo_id) VALUES (?, ?)", [nombre_cliente, id_platillo], (err) => {
        if (err) return res.send("Error al guardar");
        res.send("<body style='background:#fdf5e6; font-family:sans-serif; text-align:center; padding-top:50px;'><h1 style='color:#4b3621;'>¡Pedido Recibido!</h1><a href='/' style='color:#d2691e;'>Volver al Menú</a></body>");
    });
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));