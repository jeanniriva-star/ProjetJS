import React, { useEffect, useState } from "react";

export default function ClientsList() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/clients")
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Erreur récupération clients :", err));
  }, []);

  const modifierClient = (id) => {
    const clientIndex = clients.findIndex((c) => c.idcli === id);
    const updatedClients = [...clients];
    const client = updatedClients[clientIndex];

    if (!client.editing) {
      client.editing = true;
    } else {
      // Envoi PUT vers /modifierClient/:id
      fetch(`http://localhost:3000/modifierClient/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: client.nomcli,
          prenom: client.prenomcli,
          tel: client.telcli,
          adr: client.adrcli,
          cin: client.CINcli,
          sexe: client.sexe,
        }),
      })
        .then((res) => res.text())
        .then((msg) => {
          alert(msg);
          client.editing = false;
          setClients(updatedClients);
        })
        .catch((err) => console.error("Erreur modification client :", err));
    }
    setClients(updatedClients);
  };

  const supprimerClient = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce client ?")) {
      fetch("http://localhost:3000/supprimerClient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      })
        .then((res) => res.text())
        .then((msg) => {
          alert(msg);
          setClients((prev) => prev.filter((c) => c.idcli !== id));
        })
        .catch((err) => console.error("Erreur suppression client :", err));
    }
  };

  const handleInputChange = (e, id, field) => {
    const updatedClients = clients.map((client) =>
      client.idcli === id ? { ...client, [field]: e.target.value } : client
    );
    setClients(updatedClients);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", color: "aqua" }}>Liste des Clients</h1>
      <table id="clientTable" style={{ margin: "auto", width: "70%" ,color:'black'}}>
        <thead>
          <tr style={{ backgroundColor: '#0056b3', color: 'white' }}>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Téléphone</th>
            <th>Adresse</th>
            <th>CIN</th>
            <th>Sexe</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.idcli}>
              <td>{client.idcli}</td>
              {["nomcli", "prenomcli", "telcli", "adrcli", "CINcli", "sexe"].map((field) => (
                <td key={field}>
                  {client.editing ? (
                    <input
                      value={client[field]}
                      onChange={(e) => handleInputChange(e, client.idcli, field)}
                    />
                  ) : (
                    client[field]
                  )}
                </td>
              ))}
              <td>
                <button onClick={() => modifierClient(client.idcli)} style={btnModStyle}>
                  {client.editing ? "Enregistrer" : "Modifier"}
                  
                </button>
                <button onClick={() => supprimerClient(client.idcli)} style={btnSuppStyle}>Supprimer</button>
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
