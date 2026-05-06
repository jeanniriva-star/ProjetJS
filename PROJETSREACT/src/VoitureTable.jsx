import { useEffect, useState } from "react";
import './VoitureForm.css';


function VoitureTable() {
  const [voitures, setVoitures] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/voitures")
      .then((res) => res.json())
      .then((data) => setVoitures(data))
      .catch((error) => console.error("Erreur lors du chargement :", error));
  }, []);

  return (
    <div>
      <h2>Liste des voitures</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Numéro</th>
            <th>Marque</th>
            <th>Nom</th>
            <th>Localisation</th>
          </tr>
        </thead>
        <tbody>
          {voitures.map((v, index) => (
            <tr key={index}>
              <td>{v.numerovoiture}</td>
              <td>{v.marque}</td>
              <td>{v.nomvoiture}</td>
              <td>{v.localisation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VoitureTable;
