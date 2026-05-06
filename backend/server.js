const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express(); // ← cette ligne est OBLIGATOIRE

const PORT = 5000;

// Middleware pour accepter les données JSON
app.use(cors());
app.use(bodyParser.json());

/* Route POST pour recevoir les données d’un formulaire
app.post('/voitures', (req, res) => {
    const { numero, marque, nom, localisation } = req.body;
    console.log('Voiture reçue :', req.body);
    res.json({ message: 'Voiture enregistrée avec succès !' });
});*/

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});


const mysql = require('mysql2');

// Connexion à la base de données
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'automobile'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connecté à la base MySQL');
});

app.post('/voitures', (req, res) => {
    const { nom, numero, marque, localisation } = req.body;

    const sql = 'INSERT INTO voiture ( nomvoiture,numerovoiture, marque, localisation) VALUES (?, ?, ?, ?)';
    db.query(sql, [nom, numero, marque, localisation], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(200).json({ message: 'Voiture enregistrée en base de données !' });
    });
});

app.get('/voitures', (req, res) => {
    db.query('SELECT * FROM voiture', (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Erreur lors de la récupération des voitures' });
      }
      res.status(200).json(results);
    });
  });
  

