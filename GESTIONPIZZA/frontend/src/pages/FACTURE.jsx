import React, { useState } from 'react';
import '../FACTURE.css';


function Facture() {
  const [numCom, setNumCom] = useState('');
  const [dateFacturation, setDateFacturation] = useState('');
  const [codeFacture, setCodeFacture] = useState('');
  const [commandeInfo, setCommandeInfo] = useState({
    numero_commande: '',
    numero_client: '',
    nom_client: '',
    pizza: '',
    prix: '',
  });
  const [nombre, setNombre] = useState('');
  const [tableauProduits, setTableauProduits] = useState([]);
  const [montantPaye, setMontantPaye] = useState(0);

  const handleRecherche = async (e) => {
    e.preventDefault();
    if (!numCom.trim()) {
      alert('Veuillez entrer un numéro de commande !');
      return;
    }
    try {
      const res = await fetch(`http://localhost:3000/rechercheCommande/${numCom}`);
      if (!res.ok) throw new Error('Commande non trouvée !');
      const data = await res.json();
      setCommandeInfo({
        numero_commande: numCom,
        numero_client: data.idcli,
        nom_client: data.nomcli,
        pizza: data.nompizza,
        prix: data.prixpizza,
      });
    } catch (err) {
      alert(err.message);
      setCommandeInfo({
        numero_commande: '',
        numero_client: '',
        nom_client: '',
        pizza: '',
        prix: '',
      });
    }
  };

  const handleAjouterDansTableau = () => {
    const { pizza, nom_client, prix } = commandeInfo;
    if (!pizza || !nombre || !nom_client || !prix) {
      alert("Veuillez remplir tous les champs avant d'ajouter");
      return;
    }

    const prixLigne = parseFloat(prix) * parseInt(nombre, 10);
    const nouvelleLigne = {
      pizza,
      nom_client,
      nombre,
      prix: prixLigne.toFixed(2),
    };

    setTableauProduits([...tableauProduits, nouvelleLigne]);
    setMontantPaye(prev => prev + prixLigne);
    setNombre(''); // reset nombre après ajout
  };

  const handleReset = () => {
    setNumCom('');
    setDateFacturation('');
    setCodeFacture('');
    setCommandeInfo({
      numero_commande: '',
      numero_client: '',
      nom_client: '',
      pizza: '',
      prix: '',
    });
    setNombre('');
    setTableauProduits([]);
    setMontantPaye(0);
  };

  const handleEnvoyerFacture = async () => {
    if (!dateFacturation || !codeFacture || tableauProduits.length === 0) {
      alert('Veuillez remplir la date, le code facture et ajouter au moins un produit.');
      return;
    }

    // Préparation de la data à envoyer, tu peux adapter selon ton API
    const factureData = {
      code_facture: codeFacture,
      date_facturation: dateFacturation,
      numero_commande: commandeInfo.numero_commande,
      numero_client: commandeInfo.numero_client,
      produits: tableauProduits,
      montant_paye: montantPaye.toFixed(2),
    };

    try {
      const res = await fetch('http://localhost:3000/ajouterFacture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(factureData),
      });
      const msg = await res.text();
      alert(msg);

      if (res.ok) {
        handleReset();
      }
    } catch (error) {
      alert('Erreur lors de l\'envoi de la facture : ' + error.message);
    }
  };

  return (
    <form onSubmit={handleRecherche}>
      <div className="container">
        <h1>FACTURE</h1>

        <div className="form-header" style={{ display: 'flex', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="date_facturation">Date de facturation :</label>
            <input
              type="date"
              id="date_facturation"
              value={dateFacturation}
              onChange={e => setDateFacturation(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="code_facture">Code de facture :</label>
            <input
              type="text"
              id="code_facture"
              value={codeFacture}
              onChange={e => setCodeFacture(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <input
            type="text"
            id="numcom"
            placeholder="Numéro de commande"
            value={numCom}
            onChange={e => setNumCom(e.target.value)}
          />
          <button type="submit" id="recherche" style={{ marginLeft: '0.5rem' }}>
            RECHERCHER
          </button>
        </div>

        <div className="form-main" style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
          <div className="form-column" style={{ flex: 1 }}>
            <div className="form-group">
              <label>Numéro de commande :</label>
              <input type="text" readOnly value={commandeInfo.numero_commande} />
            </div>

            <div className="form-group">
              <label>Numéro du client :</label>
              <input type="text" readOnly value={commandeInfo.numero_client} />
            </div>

            <div className="form-group">
              <label>Prix pizza :</label>
              <input type="text" readOnly value={commandeInfo.prix} />
            </div>

            <div className="form-group">
              <label>Nom du client :</label>
              <input type="text" readOnly value={commandeInfo.nom_client} />
            </div>

            <div className="form-group">
              <label>Pizza :</label>
              <input type="text" readOnly value={commandeInfo.pizza} />
            </div>
          </div>

          <div className="form-column" style={{ flex: 1 }}>
            <div className="form-group">
              <label>Nombre des produits :</label>
              <input
                type="number"
                id="nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                min="1"
              />
              <button
                type="button"
                id="ajouttab"
                onClick={handleAjouterDansTableau}
                style={{ marginLeft: '0.5rem' }}
              >
                AJOUTER DANS LE TABLEAU
              </button>
            </div>

            <table
              id="tableau"
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginTop: '1rem',
                
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#0056b3', color: 'black' }}>
                  <th style={{ border: '1px solid black', padding: '8px' }}>Pizza</th>
                  <th style={{ border: '1px solid black', padding: '8px' }}>Nom Client</th>
                  <th style={{ border: '1px solid black', padding: '8px' }}>Nombre</th>
                  <th style={{ border: '1px solid black', padding: '8px' }}>Prix</th>
                </tr>
              </thead>
              <tbody id="tableau_produit">
                {tableauProduits.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{item.pizza}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{item.nom_client}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{item.nombre}</td>
                    <td style={{ border: '1px solid black', padding: '8px' }}>{item.prix}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              className="form-footer"
              style={{
                marginTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div className="buttons">
                <button type="button" onClick={handleReset}>
                  ANNULER
                </button>
                <button
                  type="button"
                  onClick={handleEnvoyerFacture}
                  style={{ marginLeft: '1rem', backgroundColor: '#28a745', color: 'white' }}
                >
                  ENVOYER FACTURE
                </button>
              </div>

              <div className="montant">
                <label htmlFor="montant_paye">Montant à payer :</label>
                <input
                  type="text"
                  id="montant_paye"
                  value={montantPaye.toFixed(2)}
                  readOnly
                  style={{ marginLeft: '0.5rem' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default Facture;
