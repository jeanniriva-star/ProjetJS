const API_BASE = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('#clientForm')) clientInit();
  if (document.querySelector('#logementForm')) logementInit();
  if (document.querySelector('#achatForm')) achatInit();
});

function clientInit() {
  const form = document.getElementById('clientForm');
  const table = document.getElementById('clientTableBody');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const nom = document.getElementById('nom').value;
      const email = document.getElementById('email').value;
      const res = await fetch(API_BASE + '/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, email })
      });
      if (!res.ok) throw new Error("Échec de l'ajout du client.");
      form.reset();
      loadClients();
    } catch (err) {
      alert("Erreur lors de l'ajout : " + err.message);
    }
  });

  async function loadClients() {
    try {
      const res = await fetch(API_BASE + '/clients');
      const clients = await res.json();
      table.innerHTML = '';
      clients.forEach(c => {
        const row = `<tr><td>${c.id}</td><td>${c.nom}</td><td>${c.email}</td>
        <td><button class="delete-btn" onclick="deleteClient(${c.id})">Supprimer</button></td></tr>`;
        table.innerHTML += row;
      });
    } catch (err) {
      alert("Erreur lors du chargement des clients : " + err.message);
    }
  }

  window.deleteClient = async (id) => {
    try {
      const res = await fetch(API_BASE + '/clients/' + id, { method: 'DELETE' });
      if (!res.ok) throw new Error("Échec de la suppression.");
      loadClients();
    } catch (err) {
      alert("Erreur lors de la suppression : " + err.message);
    }
  }

  loadClients();
}

function logementInit() {
  const form = document.getElementById('logementForm');
  const table = document.getElementById('logementTableBody');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const adresse = document.getElementById('adresse').value;
      const prix = document.getElementById('prix').value;
      const res = await fetch(API_BASE + '/logements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adresse, prix })
      });
      if (!res.ok) throw new Error("Échec de l'ajout du logement.");
      form.reset();
      loadLogements();
    } catch (err) {
      alert("Erreur lors de l'ajout : " + err.message);
    }
  });

  async function loadLogements() {
    try {
      const res = await fetch(API_BASE + '/logements');
      const logements = await res.json();
      table.innerHTML = '';
      logements.forEach(l => {
        const row = `<tr><td>${l.id}</td><td>${l.adresse}</td><td>${l.prix}</td>
        <td><button class="delete-btn" onclick="deleteLogement(${l.id})">Supprimer</button></td></tr>`;
        table.innerHTML += row;
      });
    } catch (err) {
      alert("Erreur lors du chargement des logements : " + err.message);
    }
  }

  window.deleteLogement = async (id) => {
    try {
      const res = await fetch(API_BASE + '/logements/' + id, { method: 'DELETE' });
      if (!res.ok) throw new Error("Échec de la suppression.");
      loadLogements();
    } catch (err) {
      alert("Erreur lors de la suppression : " + err.message);
    }
  }

  loadLogements();
}

function achatInit() {
  const form = document.getElementById('achatForm');
  const table = document.getElementById('achatTableBody');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const clientid = document.getElementById('clientId').value;
      const logementid = document.getElementById('logementId').value;
      const dateAchat = document.getElementById('dateAchat').value;
      const res = await fetch(API_BASE + '/achats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientid, logementid, dateAchat })
      });
      if (!res.ok) throw new Error("Échec de l'ajout de l'achat.");
      form.reset();
      loadAchats();
    } catch (err) {
      alert("Erreur lors de l'ajout : " + err.message);
    }
  });

  async function loadAchats() {
    try {
      const res = await fetch(API_BASE + '/achats');
      const achats = await res.json();
      table.innerHTML = '';
      achats.forEach(a => {
        const row = `<tr><td>${a.id}</td><td>${a.clientid}</td><td>${a.logementid}</td><td>${a.dateAchat}</td>
        <td><button class="delete-btn" onclick="deleteAchat(${a.id})">Supprimer</button></td></tr>`;
        table.innerHTML += row;
      });
    } catch (err) {
      alert("Erreur lors du chargement des achats : " + err.message);
    }
  }

  window.deleteAchat = async (id) => {
    try {
      const res = await fetch(API_BASE + '/achats/' + id, { method: 'DELETE' });
      if (!res.ok) throw new Error("Échec de la suppression.");
      loadAchats();
    } catch (err) {
      alert("Erreur lors de la suppression : " + err.message);
    }
  }

  loadAchats();
}
