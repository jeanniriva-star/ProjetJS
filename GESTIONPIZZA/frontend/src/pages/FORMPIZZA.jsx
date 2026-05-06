import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../global.css';

function PizzaForm() {
  const [numpiz, setNumpiz] = useState('');
  const [nom, setNom] = useState('');
  const [cat, setCat] = useState('');
  const [prix, setPrix] = useState('');
  const [nb, setNb] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!/^\d+$/.test(numpiz)) {
      newErrors.numpiz = 'Le numéro de pizza doit contenir uniquement des chiffres.';
    }

    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nom)) {
      newErrors.nom = 'Le nom doit contenir uniquement des lettres.';
    }

    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(cat)) {
      newErrors.cat = 'La catégorie doit contenir uniquement des lettres.';
    }

    if (!/^\d+(\.\d{1,2})?$/.test(prix)) {
      newErrors.prix = 'Le prix doit être un nombre valide.';
    }

    if (!/^\d+$/.test(nb)) {
      newErrors.nb = 'Le nombre total doit contenir uniquement des chiffres.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const data = {
      numpiz: Number(numpiz),
      nom,
      cat,
      prix: Number(prix),
      nb: Number(nb),
    };

    try {
      const response = await fetch('http://localhost:3000/FORMPIZZA', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Pizza ajoutée avec succès !');
        setNumpiz('');
        setNom('');
        setCat('');
        setPrix('');
        setNb('');
        setErrors({});
      } else {
        alert("Erreur lors de l'ajout de la pizza");
      }
    } catch (error) {
      alert('Erreur réseau : ' + error.message);
    }
  };

  return (
    <div className="form">
      <h1>GESTION D'ACHAT DU PIZZA</h1>
      <p>Inclure ici les pizzas que vous voulez !</p>

      <form onSubmit={handleSubmit}>
        <label>Pizza numéro</label><br />
        <input
          type="text"
          value={numpiz}
          onChange={(e) => setNumpiz(e.target.value)}
        />
        {errors.numpiz && <p style={{ color: 'red' }}>{errors.numpiz}</p>}
        <br /><br />

        <label>Nom du pizza</label><br />
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        {errors.nom && <p style={{ color: 'red' }}>{errors.nom}</p>}
        <br /><br />

        <label>Catégorie du pizza</label><br />
        <input
          type="text"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
        />
        {errors.cat && <p style={{ color: 'red' }}>{errors.cat}</p>}
        <br /><br />

        <label>Prix du pizza</label><br />
        <input
          type="text"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
        />
        {errors.prix && <p style={{ color: 'red' }}>{errors.prix}</p>}
        <br /><br />

        <label>Nombre Total</label><br />
        <input
          type="text"
          value={nb}
          onChange={(e) => setNb(e.target.value)}
        />
        {errors.nb && <p style={{ color: 'red' }}>{errors.nb}</p>}
        <br /><br />

        <button type="submit">AJOUTER</button>
        <button type="reset" onClick={() => {
          setNumpiz('');
          setNom('');
          setCat('');
          setPrix('');
          setNb('');
          setErrors({});
        }}>ANNULER</button>
      </form>

      <br /><br />
      <Link to="/Pizza-List">CLIQUEZ ICI POUR GÉRER DES PIZZAS</Link>
    </div>
  );
}

export default PizzaForm;
