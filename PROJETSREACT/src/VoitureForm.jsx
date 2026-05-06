import { useState } from "react";

function VoitureForm() {
  const [formData, setFormData] = useState({
    numero: '',
    marque: '',
    nom: '',
    localisation: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const voiture = {
      numero: formData.numero,
      marque: formData.marque,
      nom: formData.nom,
      localisation: formData.localisation
    };

    fetch("http://localhost:5000/voitures", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(voiture)
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Réponse du serveur :", data);
        alert(data.message);
        setFormData({
          numero: '',
          marque: '',
          nom: '',
          localisation: ''
        });
      })
      .catch((error) => console.error("Erreur :", error));
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
  <h2>Insertion des données des voitures</h2>

  <div className="form-group">
    <label htmlFor="numero">Numéro du voiture</label>
    <input type="text" id="numero" name="numero" value={formData.numero} onChange={handleChange} required />
  </div>

  <div className="form-group">
    <label htmlFor="marque">Marque</label>
    <input type="text" id="marque" name="marque" value={formData.marque} onChange={handleChange} required />
  </div>

  <div className="form-group">
    <label htmlFor="nom">Nom</label>
    <input type="text" id="nom" name="nom" value={formData.nom} onChange={handleChange} required />
  </div>

  <div className="form-group">
    <label htmlFor="localisation">Localisation</label>
    <input type="text" id="localisation" name="localisation" value={formData.localisation} onChange={handleChange} required />
  </div>

  <button type="submit">Valider</button>
</form>

  );
}

export default VoitureForm;
