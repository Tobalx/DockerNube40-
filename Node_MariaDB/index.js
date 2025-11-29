const express = require('express');
const path = require('path');
const mysql = require('mysql2');

const app = express();

//conxion a base de  datos 
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

db.connect(err => {
    if(err) console.log("Error de conexion", err);
    else console.log("conectado a la base de datos")
});

//servir html estatico
app.get("/", (req, res) =>{
    res.sendFile(path.join(__dirname, "views/index.html"));;
});

//
app.get("/productos", (req, res) => {
    db.query("SELECT * FROM productos", (err, row) => {
        if (err) return res.json({ error: err});
        res.json(rows);
    });
});

app.listen(3000, () =>{
    console.log("Servidor en http://localhost:3000");
});