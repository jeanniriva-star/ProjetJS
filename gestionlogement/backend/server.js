const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const db=mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gestiondb2'
});
db.connect(err =>{
  if(err){
    console.error("erreur de la connection",err);
  }
  else{
    console.log("vous etes connectee");
  }
});

// --- Clients ---
app.get('/clients', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM client');
  res.json(rows);
});
app.post('/clients', async (req, res) => {
  const { nom, email } = req.body;
  await db.query('INSERT INTO client (nom, email) VALUES (?, ?)', [nom, email]);
  res.sendStatus(201);
});
app.delete('/clients/:id', async (req, res) => {
  await db.query('DELETE FROM client WHERE id = ?', [req.params.id]);
  res.sendStatus(204);
});




// --- Logements ---
app.get('/logements', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM logement');
  res.json(rows);
});
app.post('/logements', async (req, res) => {
  const { adresse, prix } = req.body;
  await db.query('INSERT INTO logement (adresse, prix) VALUES (?, ?)', [adresse, prix]);
  res.sendStatus(201);
});
app.delete('/logements/:id', async (req, res) => {
  await db.query('DELETE FROM logement WHERE id = ?', [req.params.id]);
  res.sendStatus(204);
});

// --- Achats ---
app.get('/achats', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM achat');
  res.json(rows);
});
app.post('/achats', async (req, res) => {
  const { clientid, logementid, dateAchat } = req.body;
  await db.query('INSERT INTO achat (clientid, logementid, dateAchat) VALUES (?, ?, ?)', [clientid, logementid, dateAchat]);
  res.sendStatus(201);
});
app.delete('/achats/:id', async (req, res) => {
  await db.query('DELETE FROM achat WHERE id = ?', [req.params.id]);
  res.sendStatus(204);
});

app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));
