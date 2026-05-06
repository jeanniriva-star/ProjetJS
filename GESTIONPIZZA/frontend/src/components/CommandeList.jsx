// src/pages/CommandeList.jsx
import React, { useEffect, useState } from 'react';

const CommandeList = () => {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États du formulaire d'ajout
  const [newCommande, setNewCommande] = useState({
    idc: '',
    datecom: '',
    idcli: '',
    totalcom: '',
  });

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = () => {
    setLoading(true);
    fetch('http://localhost:3000/commande')
      .then(res => res.json())
      .then(data => {
        setCommandes(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Erreur lors du chargement des commandes');
        setLoading(false);
      });
  };

  const modifierCommande = (idc) => {
    setCommandes(prev =>
      prev.map(cmd =>
        cmd.idcom === idc
          ? { ...cmd, editing: !cmd.editing }
          : cmd
      )
    );
  };

  const enregistrerCommande = (idc, updatedCmd) => {
    fetch(`http://localhost:3000/modifierCommande/${idc}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: updatedCmd.datecom,
        idcli: updatedCmd.idcli,
        ttl: parseFloat(updatedCmd.totalcom),
      }),
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        setCommandes(prev =>
          prev.map(cmd =>
            cmd.idcom === idc
              ? { ...updatedCmd, idcom: idc, editing: false }
              : cmd
          )
        );
      });
  };

  const supprimerCommande = (idc) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette commande ?')) {
      fetch('http://localhost:3000/supprimerCommande', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idc }),
      })
        .then(res => res.text())
        .then(msg => {
          alert(msg);
          setCommandes(prev => prev.filter(c => c.idcom !== idc));
        });
    }
  };

  // Gestion ajout commande
  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewCommande(prev => ({ ...prev, [name]: value }));
  };

  const ajouterCommande = (e) => {
    e.preventDefault();
    if (!newCommande.idc || !newCommande.datecom || !newCommande.idcli || !newCommande.totalcom) {
      alert('Tous les champs sont obligatoires');
      return;
    }
    fetch('http://localhost:3000/COMMANDEFORM', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idc: newCommande.idc,
        date: newCommande.datecom,
        idcli: newCommande.idcli,
        ttl: parseFloat(newCommande.totalcom),
      }),
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        setNewCommande({ idc: '', datecom: '', idcli: '', totalcom: '' });
        fetchCommandes();
      });
  };

  return (
    <div style={{ maxWidth: 900, margin: 'auto' }}>
      <h1 style={{ color: 'aqua', textAlign: 'center' }}>Liste des Commandes</h1>

      {/* Tableau commandes */}
      {!loading && !error && (
        <table style={{
          margin: 'auto',
          width: '100%',
          borderCollapse: 'collapse',
          border: '1px solid black',
          color:'black'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#0056b3', color: 'white' }}>
              <th>IDCOM</th>
              <th>Date commande</th>
              <th>Numéro client</th>
              <th>Total commandé</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {commandes.map(cmd => (
              <tr key={cmd.idcom}>
                <td>{cmd.idcom}</td>
                <td>
                  {cmd.editing ? (
                    <input
                      type="date"
                      value={cmd.datecom.slice(0, 10)} // format YYYY-MM-DD
                      onChange={(e) =>
                        setCommandes(prev =>
                          prev.map(c =>
                            c.idcom === cmd.idcom ? { ...c, datecom: e.target.value } : c
                          )
                        )
                      }
                    />
                  ) : (
                    new Date(cmd.datecom).toLocaleDateString()
                  )}
                </td>
                <td>
                  {cmd.editing ? (
                    <input
                      value={cmd.idcli}
                      onChange={(e) =>
                        setCommandes(prev =>
                          prev.map(c =>
                            c.idcom === cmd.idcom ? { ...c, idcli: e.target.value } : c
                          )
                        )
                      }
                    />
                  ) : (
                    cmd.idcli
                  )}
                </td>
                <td>
                  {cmd.editing ? (
                    <input
                      type="number"
                      step="0.01"
                      value={cmd.totalcom}
                      onChange={(e) =>
                        setCommandes(prev =>
                          prev.map(c =>
                            c.idcom === cmd.idcom ? { ...c, totalcom: e.target.value } : c
                          )
                        )
                      }
                    />
                  ) : (
                    cmd.totalcom
                  )}
                </td>
                <td>
                  <button
                    style={{ borderRadius: '10px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  cursor: 'pointer',
  margin: '2px',}}
                    onClick={() =>
                      cmd.editing
                        ? enregistrerCommande(cmd.idcom, {
                            datecom: cmd.datecom,
                            idcli: cmd.idcli,
                            totalcom: cmd.totalcom,
                          })
                        : modifierCommande(cmd.idcom)
                    }
                  >
                    {cmd.editing ? 'Enregistrer' : 'Modifier'}
                  </button>
                  <button
                    style={{  borderRadius: '10px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  cursor: 'pointer',
  margin: '2px', }}
                    onClick={() => supprimerCommande(cmd.idcom)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CommandeList;
