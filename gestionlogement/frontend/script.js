// Remplacez l’URL de base de votre API ici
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
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
     fetch('/clients', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ nom, email })
    });
    form.reset();
    loadClients();
  });

  async function loadClients() {
    const res = fetch('/clients');
    const clients =  res.json();
    table.innerHTML = '';
    clients.forEach(c => {
      const row = `<tr><td>${c.id}</td><td>${c.nom}</td><td>${c.email}</td>
      <td><button class="delete-btn" onclick="deleteClient(${c.id})">Supprimer</button></td></tr>`;
      table.innerHTML += row;
    });
  }

  window.deleteClient = async (id) => {
   fetch('/clients/' + id, { method: 'DELETE' });
    loadClients();
  }

  loadClients();
}

function logementInit() {
  const form = document.getElementById('logementForm');
  const table = document.getElementById('logementTableBody');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const adresse = document.getElementById('adresse').value;
    const prix = document.getElementById('prix').value;
     fetch(API_BASE + '/logements', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ adresse, prix })
    });
    form.reset();
    loadLogements();
  });

  async function loadLogements() {
    const res =  fetch(API_BASE + '/logements');
    const logements =  res.json();
    table.innerHTML = '';
    logements.forEach(l => {
      const row = `<tr><td>${l.id}</td><td>${l.adresse}</td><td>${l.prix}</td>
      <td><button class="delete-btn" onclick="deleteLogement(${l.id})">Supprimer</button></td></tr>`;
      table.innerHTML += row;
    });
  }

  window.deleteLogement = async (id) => {
     fetch(API_BASE + '/logements/' + id, { method: 'DELETE' });
    loadLogements();
  }

  loadLogements();
}

function achatInit() {
  const form = document.getElementById('achatForm');
  const table = document.getElementById('achatTableBody');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const clientid = document.getElementById('clientId').value;
    const logementid = document.getElementById('logementId').value;
    const dateAchat = document.getElementById('dateAchat').value;
     fetch(API_BASE + '/achats', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ clientid, logementid, dateAchat })
    });
    form.reset();
    loadAchats();
  });

  async function loadAchats() {
    const res =  fetch(API_BASE + '/achats');
    const achats =  res.json();
    table.innerHTML = '';
    achats.forEach(a => {
      const row = `<tr><td>${a.id}</td><td>${a.clientid}</td><td>${a.logementid}</td><td>${a.dateAchat}</td>
      <td><button class="delete-btn" onclick="deleteAchat(${a.id})">Supprimer</button></td></tr>`;
      table.innerHTML += row;
    });
  }

  window.deleteAchat = async (id) => {
     fetch(API_BASE + '/achats/' + id, { method: 'DELETE' });
    loadAchats();
  }

  loadAchats();
}
