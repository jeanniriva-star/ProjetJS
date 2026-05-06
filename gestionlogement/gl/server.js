const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gestiondb2'
});

db.connect(err => {
  if (err) {
    console.error("Erreur de connexion :", err);
  } else {
    console.log("Connexion à MySQL réussie.");
  }
});

// --- Clients ---
app.get('/clients', (req, res) => {
  db.query('SELECT * FROM client', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

app.post('/clients', (req, res) => {
  const { nom, email } = req.body;
  db.query('INSERT INTO client (nom, email) VALUES (?, ?)', [nom, email], (err) => {
    if (err) {
      console.error("Erreur MySQL :", err);
      return res.status(500).send("Erreur lors de l'ajout");
    }
    res.send("Client ajouté");
  });
});

app.delete('/clients/:id', (req, res) => {
  db.query('DELETE FROM client WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send("Erreur lors de la suppression");
    res.send("Client supprimé");
  });
});

// --- Logements ---
app.get('/logements', (req, res) => {
  db.query('SELECT * FROM logement', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

app.post('/logements', (req, res) => {
  const { adresse, prix } = req.body;
  db.query('INSERT INTO logement (adresse, prix) VALUES (?, ?)', [adresse, prix], (err) => {
    if (err) return res.status(500).send("Erreur lors de l'ajout");
    res.send("Logement ajouté");
  });
});

app.delete('/logements/:id', (req, res) => {
  db.query('DELETE FROM logement WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send("Erreur lors de la suppression");
    res.send("Logement supprimé");
  });
});

// --- Achats ---
app.get('/achats', (req, res) => {
  db.query('SELECT * FROM achat', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

app.post('/achats', (req, res) => {
  const { clientid, logementid, dateAchat } = req.body;
  db.query(
    'INSERT INTO achat (clientid, logementid, dateAchat) VALUES (?, ?, ?)',
    [clientid, logementid, dateAchat],
    (err) => {
      if (err) return res.status(500).send("Erreur lors de l'ajout");
      res.send("Achat enregistré");
    }
  );
});

app.delete('/achats/:id', (req, res) => {
  db.query('DELETE FROM achat WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send("Erreur lors de la suppression");
    res.send("Achat supprimé");
  });
});

app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));
