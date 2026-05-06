import React, { useState } from "react";
import { Link } from "react-router-dom";
import '../global.css';

export default function CommandeForm() {
  const [formData, setFormData] = useState({
    idc: "",
    date: "",
    idcli: "",
    ttl: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!/^\d+$/.test(formData.idc)) {
      newErrors.idc = "Le numéro de commande doit contenir uniquement des chiffres.";
    }

    if (!formData.date) {
      newErrors.date = "Veuillez sélectionner une date.";
    }

    if (!/^\d+$/.test(formData.idcli)) {
      newErrors.idcli = "Le numéro de client doit contenir uniquement des chiffres.";
    }

    if (!/^\d+(\.\d{1,2})?$/.test(formData.ttl)) {
      newErrors.ttl = "Le total doit être un nombre valide.";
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
      const res = await fetch("http://localhost:3000/COMMANDEFORM", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const message = await res.text();
      alert(message);
      setFormData({ idc: "", date: "", idcli: "", ttl: "" });
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'envoi");
    }
  };

  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <h1>GESTION DES COMMANDES</h1>
        <p>On va gérer les commandes ici</p><br />

        <label htmlFor="idc">Numéro de commande</label>
        <input type="number" name="idc" value={formData.idc} onChange={handleChange} />
        {errors.idc && <p style={{ color: "red" }}>{errors.idc}</p>}<br />

        <label htmlFor="date">Date de commande</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} />
        {errors.date && <p style={{ color: "red" }}>{errors.date}</p>}<br />

        <label htmlFor="idcli">Numéro de client</label>
        <input type="number" name="idcli" value={formData.idcli} onChange={handleChange} />
        {errors.idcli && <p style={{ color: "red" }}>{errors.idcli}</p>}<br />

        <label htmlFor="ttl">Total Commandé</label>
        <input type="number" name="ttl" value={formData.ttl} onChange={handleChange} />
        {errors.ttl && <p style={{ color: "red" }}>{errors.ttl}</p>}<br />

        <button type="submit">VALIDER</button>
        <button
          type="reset"
          onClick={() => {
            setFormData({ idc: "", date: "", idcli: "", ttl: "" });
            setErrors({});
          }}
        >
          ANNULER
        </button><br /><br />

        <Link to="/Commande-List">MIS A JOUR DES COMMANDES</Link>
      </form>
    </div>
  );
}
