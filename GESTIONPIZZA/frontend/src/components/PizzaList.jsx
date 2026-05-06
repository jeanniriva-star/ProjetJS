// src/pages/PizzaList.jsx
import React, { useEffect, useState } from 'react';

function PizzaList() {
  const [pizzas, setPizzas] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    nompizza: '',
    categorie: '',
    prixpizza: '',
    nbpizza: '',
  });

  // Chargement initial des pizzas
  useEffect(() => {
    fetch('http://localhost:3000/pizza')
      .then(res => res.json())
      .then(data => setPizzas(data))
      .catch(err => alert('Erreur chargement pizzas: ' + err.message));
  }, []);

  const startEditing = (pizza) => {
    setEditingId(pizza.idpizza);
    setEditForm({
      nompizza: pizza.nompizza,
      categorie: pizza.categorie,
      prixpizza: pizza.prixpizza,
      nbpizza: pizza.nbpizza,
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Fonction pour enregistrer les modifications
  const saveEdit = (idp) => {
    fetch(`http://localhost:3000/modifierPizza/${idp}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm),
    })
      .then(res => res.text())
      .then(msg => {
        alert(msg);
        setPizzas(pizzas.map(p =>
          p.idpizza === idp ? { ...p, ...editForm } : p
        ));
        setEditingId(null);
      })
      .catch(err => alert('Erreur mise à jour: ' + err.message));
  };

  const supprimerPizza = (idpizza) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce pizza ?')) {
      fetch('http://localhost:3000/supprimerPizza', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idp: idpizza }),
      })
        .then(res => res.text())
        .then(msg => {
          alert(msg);
          setPizzas(pizzas.filter(p => p.idpizza !== idpizza));
        })
        .catch(err => alert('Erreur suppression: ' + err.message));
    }
  };

  return (
    <div>
      <h1 style={{ color: 'aqua', textAlign: 'center' }}>Liste des pizza</h1>
      <table
        id="pizzaTable"
        style={{
          marginLeft: 'auto',
          marginRight: 'auto',
          width: '70%',
          borderCollapse: 'collapse',
          border: '1px solid black',
          color:'black'
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#0056b3', color: 'white' }}>
            <th>Idpizza</th>
            <th>Nom pizza</th>
            <th>Catégorie</th>
            <th>Prix</th>
            <th>Nombre</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pizzas.map((pizza) => (
            <tr key={pizza.idpizza} style={{ border: '1px solid black' }}>
              <td style={{ padding: 10, border: '1px solid black' }}>{pizza.idpizza}</td>
              <td style={{ padding: 10, border: '1px solid black' }}>
                {editingId === pizza.idpizza ? (
                  <input
                    name="nompizza"
                    value={editForm.nompizza}
                    onChange={handleChange}
                  />
                ) : (
                  pizza.nompizza
                )}
              </td>
              <td style={{ padding: 10, border: '1px solid black' }}>
                {editingId === pizza.idpizza ? (
                  <input
                    name="categorie"
                    value={editForm.categorie}
                    onChange={handleChange}
                  />
                ) : (
                  pizza.categorie
                )}
              </td>
              <td style={{ padding: 10, border: '1px solid black' }}>
                {editingId === pizza.idpizza ? (
                  <input
                    type="number"
                    name="prixpizza"
                    value={editForm.prixpizza}
                    onChange={handleChange}
                  />
                ) : (
                  pizza.prixpizza
                )}
              </td>
              <td style={{ padding: 10, border: '1px solid black' }}>
                {editingId === pizza.idpizza ? (
                  <input
                    type="number"
                    name="nbpizza"
                    value={editForm.nbpizza}
                    onChange={handleChange}
                  />
                ) : (
                  pizza.nbpizza
                )}
              </td>
              <td style={{ padding: 10, border: '1px solid black' }}>
                {editingId === pizza.idpizza ? (
                  <>
                    <button
                      onClick={() => saveEdit(pizza.idpizza)}
                      style={btnModStyle}
                    >
                      Enregistrer
                    </button>
                    <button
                      onClick={cancelEditing}
                      style={btnSuppStyle}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEditing(pizza)}
                      style={btnModStyle}
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => supprimerPizza(pizza.idpizza)}
                      style={btnSuppStyle}
                    >
                      Supprimer
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const btnModStyle = {
  borderRadius: '10px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  cursor: 'pointer',
  margin: '2px',
};

const btnSuppStyle = {
  borderRadius: '10px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  cursor: 'pointer',
  margin: '2px',
};

export default PizzaList;
