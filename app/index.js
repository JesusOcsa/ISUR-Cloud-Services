const express = require('express');
const mysql = require('mysql2');

const app = express();

const db = mysql.createConnection({
    host: 'db',
    user: 'root',
    password: 'root',
    database: 'isurdb'
});

db.connect((err) => {
    if (err) {
        console.log('Error MySQL:', err);
    } else {
        console.log('MySQL conectado');
    }
});

app.get('/', (req, res) => {
    res.send('ISUR Cloud Services funcionando');
});

app.listen(3000, () => {
    console.log('Servidor activo en puerto 3000');
});