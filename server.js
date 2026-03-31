const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();

app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

// Tabelle
db.run(`
CREATE TABLE IF NOT EXISTS guests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    address TEXT,
    lastVisit INTEGER
)
`);

// Gast hinzufügen
app.post('/guest', (req, res) => {
    const { name, address } = req.body;
    const year = new Date().getFullYear();

    db.run(
        "INSERT INTO guests (name, address, lastVisit) VALUES (?, ?, ?)",
        [name, address, year]
    );

    res.send({ success: true });
});

// Alle Gäste
app.get('/guests', (req, res) => {
    db.all("SELECT * FROM guests", (err, rows) => {
        res.json(rows);
    });
});

// Gewinner ziehen
app.get('/draw', (req, res) => {
    db.all("SELECT * FROM guests", (err, rows) => {
        const winner = rows[Math.floor(Math.random() * rows.length)];
        res.json(winner);
    });
});

// Alte Gäste löschen (>3 Jahre)
app.delete('/cleanup', (req, res) => {
    const year = new Date().getFullYear() - 3;

    db.run("DELETE FROM guests WHERE lastVisit < ?", [year]);
    res.send({ cleaned: true });
});

app.listen(3000, () => console.log("Server läuft auf 3000"));
module.exports = app;