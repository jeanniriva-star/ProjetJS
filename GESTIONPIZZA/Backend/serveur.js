const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// // Connexion à la base de données
// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: '',
//     database: 'gestion_pizza'
// }); 

// db.connect(err => {
//     if (err) {
//         console.error('Erreur de la connexion à MySQL :', err);
//     } else {
//         console.log('Vous êtes connecté à MySQL !');
//     }
// });
// Connexion à la base de données
const db = mysql.createConnection({
    host: '127.0.0.1',   // ou 'localhost'
    user: 'root',
    password: '',
    database: 'gestion_pizza1',
    port: 3307           // ⚠️ Ajout du port correct
}); 

db.connect(err => {
    if (err) {
        console.error('Erreur de la connexion à MySQL :', err);
    } else {
        console.log('Vous êtes connecté à MySQL !');
    }
});

// ======================== CLIENTS ========================

// Ajout client
app.post("/CLIENTFORM", (req, res) => {
    const { id, nom, prenom, tel, adr, cin, sexe } = req.body;
    const sql = 'INSERT INTO clients(idcli, nomcli, prenomcli, adrcli, telcli, CINcli, sexe) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [id, nom, prenom, adr, tel, cin, sexe], (err, result) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            res.status(500).send("Erreur lors de l'ajout du client");
        } else {
            res.send("Client ajouté avec succès !");
        }
    });
});

// Liste des clients
app.get("/clients", (req, res) => {
    const sql = 'SELECT * FROM clients';
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Erreur lors de la récupération :', err);
            res.status(500).send("Erreur lors de la récupération des clients");
        } else {
            res.json(result);
        }
    });
});

// Supprimer client
app.post("/supprimerClient", (req, res) => {
    const { id } = req.body;
    const sql = "DELETE FROM clients WHERE idcli = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Erreur suppression : ", err);
            res.status(500).send("Erreur lors de la suppression");
        } else {
            res.send("Suppression réussie !");
        }
    });
});

// Modifier client
app.put("/modifierClient/:id", (req, res) => {
    const { id } = req.params;
    const { nom, prenom, tel, adr, cin, sexe } = req.body;
    const sql = "UPDATE clients SET nomcli = ?, prenomcli = ?, telcli = ?, adrcli = ?, CINcli = ?, sexe = ? WHERE idcli = ?";
    db.query(sql, [nom, prenom, tel, adr, cin, sexe, id], (err, result) => {
        if (err) {
            console.error("Erreur de modification client :", err);
            res.status(500).send("Erreur lors de la modification");
        } else {
            res.send("Modification réussie !");
        }
    });
});

// ======================== COMMANDE ========================

// Ajout commande
app.post("/COMMANDEFORM", (req, res) => {
    const { idc, date, idcli, ttl } = req.body;
    const sql = 'INSERT INTO commande(idcom, datecom, idcli, totalcom) VALUES (?, ?, ?, ?)';
    db.query(sql, [idc, date, idcli, ttl], (err, result) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            res.status(500).send("Erreur lors de l'ajout de la commande");
        } else {
            res.send("Commande ajoutée avec succès !");
        }
    });
});

// Modifier commande
app.put("/modifierCommande/:idc", (req, res) => {
    const { idc } = req.params;
    const { date, idcli, ttl } = req.body;
    const sql = "UPDATE commande SET datecom = ?, idcli = ?, totalcom = ? WHERE idcom = ?";
    db.query(sql, [date, idcli, ttl, idc], (err, result) => {
        if (err) {
            console.error("Erreur de modification commande :", err);
            res.status(500).send("Erreur lors de la modification");
        } else {
            res.send("Modification réussie !");
        }
    });
});

// Liste des commandes
app.get("/commande", (req, res) => {
    const sql = 'SELECT * FROM commande';
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Erreur récupération commandes :', err);
            res.status(500).send("Erreur lors de la récupération des commandes");
        } else {
            res.json(result);
        }
    });
});

// Supprimer commande
app.post("/supprimerCommande", (req, res) => {
    const { idc } = req.body;
    const sql = "DELETE FROM commande WHERE idcom = ?";
    db.query(sql, [idc], (err, result) => {
        if (err) {
            console.error("Erreur suppression commande :", err);
            res.status(500).send("Erreur lors de la suppression");
        } else {
            res.send("Suppression réussie !");
        }
    });
});

// ======================== PIZZA ========================

// Ajout pizza
app.post("/FORMPIZZA", (req, res) => {
    const { numpiz, nom, cat, prix, nb } = req.body;
    const sql = 'INSERT INTO pizza(idpizza, nompizza, categorie, prixpizza, nbpizza) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [numpiz, nom, cat, prix, nb], (err, result) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            res.status(500).send("Erreur lors de l'ajout de la pizza");
        } else {
            res.send("Pizza ajoutée avec succès !");
        }
    });
});

// Modifier pizza
app.put("/modifierPizza/:idp", (req, res) => {
    const { idp } = req.params;
    const { nompizza, categorie, prixpizza, nbpizza } = req.body;
    const sql = "UPDATE pizza SET nompizza = ?, categorie = ?, prixpizza = ?, nbpizza = ? WHERE idpizza = ?";
    db.query(sql, [nompizza, categorie, prixpizza, nbpizza, idp], (err, result) => {
        if (err) {
            console.error("Erreur de modification pizza :", err);
            res.status(500).send("Erreur lors de la modification");
        } else {
            res.send("Modification réussie !");
        }
    });
});

// Liste des pizzas
app.get("/pizza", (req, res) => {
    const sql = 'SELECT * FROM pizza';
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Erreur récupération pizzas :', err);
            res.status(500).send("Erreur lors de la récupération des pizzas");
        } else {
            res.json(result);
        }
    });
});

// Supprimer pizza
app.post("/supprimerPizza", (req, res) => {
    const { idp } = req.body;
    const sql = "DELETE FROM pizza WHERE idpizza = ?";
    db.query(sql, [idp], (err, result) => {
        if (err) {
            console.error("Erreur suppression pizza :", err);
            res.status(500).send("Erreur lors de la suppression");
        } else {
            res.send("Suppression réussie !");
        }
    });
});

// ======================== STATISTIQUES ========================

app.get("/statistiques/pizzas", (req, res) => {
    const sql = `
        SELECT p.nompizza AS pizza, 
               SUM(d.quantite) AS total_vendue 
        FROM detailCom d 
        JOIN pizza p ON d.idpizza = p.idpizza 
        GROUP BY p.nompizza 
        ORDER BY total_vendue DESC
    `;
    db.query(sql, (err, result) => {
        if (err) {
            console.error("Erreur récupération statistiques :", err);
            res.status(500).send("Erreur serveur !");
        } else {
            res.json(result);
        }
    });
});

// ======================== RECHERCHE COMMANDE ========================

app.get("/rechercheCommande/:numero", (req, res) => {
    const numero = req.params.numero;
    const sql = `
        SELECT c.idcli, c.nomcli, p.nompizza, p.prixpizza 
        FROM commande co 
        JOIN clients c ON co.idcli = c.idcli 
        JOIN detailCom d ON d.idcom = co.idcom 
        JOIN pizza p ON d.idpizza = p.idpizza 
        WHERE co.idcom = ?
    `;
    db.query(sql, [numero], (err, result) => {
        if (err) {
            console.error("Erreur recherche commande :", err);
            return res.status(500).send("Erreur serveur !");
        }
        if (result.length === 0) {
            return res.status(404).send("Commande non trouvée !");
        }
        res.json(result[0]);
    });
});

// ======================== LANCEMENT SERVEUR ========================

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});
