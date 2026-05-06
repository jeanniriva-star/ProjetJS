import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../global.css';

function ClientForm() {
  const [formData, setFormData] = useState({
    id: '',
    nom: '',
    prenom: '',
    tel: '',
    adr: '',
    cin: '',
    sexe: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const newValue = type === 'radio' ? value : value;

    setFormData({
      ...formData,
      [name]: newValue,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^\d+$/.test(formData.id)) {
      newErrors.id = 'L’identifiant doit contenir uniquement des chiffres.';
    }

    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(formData.nom)) {
      newErrors.nom = 'Le nom doit contenir uniquement des lettres.';
    }

    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(formData.prenom)) {
      newErrors.prenom = 'Le prénom doit contenir uniquement des lettres.';
    }

    if (!/^\d+$/.test(formData.tel)) {
      newErrors.tel = 'Le téléphone doit contenir uniquement des chiffres.';
    }

    if (!/^\d+$/.test(formData.cin)) {
      newErrors.cin = 'Le CIN doit contenir uniquement des chiffres.';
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

    try {
      const response = await fetch('http://localhost:3000/CLIENTFORM', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Client ajouté avec succès');
        setFormData({
          id: '',
          nom: '',
          prenom: '',
          tel: '',
          adr: '',
          cin: '',
          sexe: '',
        });
        setErrors({});
      } else {
        alert("Erreur lors de l'ajout du client.");
      }
    } catch (err) {
      console.error('Erreur serveur :', err);
    }
  };

  return (
    <div className="form">
      <h1>OPERATIONS SUR LES CLIENTS</h1>
      <p>En tant que client, vous devez remplir votre information ici</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="id">Identifiant</label>
        <input type="text" name="id" value={formData.id} onChange={handleChange} />
        {errors.id && <p style={{ color: 'red' }}>{errors.id}</p>}<br />

        <label htmlFor="nom">Nom</label>
        <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
        {errors.nom && <p style={{ color: 'red' }}>{errors.nom}</p>}<br />

        <label htmlFor="prenom">Prénom</label>
        <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />
        {errors.prenom && <p style={{ color: 'red' }}>{errors.prenom}</p>}<br />

        <label htmlFor="tel">Téléphone</label>
        <input type="text" name="tel" value={formData.tel} onChange={handleChange} />
        {errors.tel && <p style={{ color: 'red' }}>{errors.tel}</p>}<br />

        <label htmlFor="adr">Adresse</label>
        <input type="text" name="adr" value={formData.adr} onChange={handleChange} /><br /><br />

        <label htmlFor="cin">CIN</label>
        <input type="text" name="cin" value={formData.cin} onChange={handleChange} />
        {errors.cin && <p style={{ color: 'red' }}>{errors.cin}</p>}<br />

        <label>Sexe</label><br />
        <input type="radio" name="sexe" value="M" checked={formData.sexe === 'M'} onChange={handleChange} /> Masculin
        <input type="radio" name="sexe" value="F" checked={formData.sexe === 'F'} onChange={handleChange} /> Féminin<br /><br />

        <button type="submit">Ajouter</button>
        <button type="reset" onClick={() => {
          setFormData({
            id: '', nom: '', prenom: '', tel: '', adr: '', cin: '', sexe: '',
          });
          setErrors({});
        }}>Annuler</button><br /><br />

        <Link to="/Clients-List">MIS A JOUR DES CLIENTS</Link>
      </form>
    </div>
  );
}

export default ClientForm;
