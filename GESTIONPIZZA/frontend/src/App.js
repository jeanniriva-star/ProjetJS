import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';


import Acceuil from './pages/Acceuil';
import FORMPIZZA from './pages/FORMPIZZA';
import CLIENTFORM from './pages/CLIENTFORM';
import COMMANDEFORM from './pages/COMMANDEFORM';
import Statistique from './pages/Statistique';
import FACTURE from './pages/FACTURE';
import ClientsList from './components/ClientList';
import CommandeList from './components/CommandeList';
import PizzaList from './components/PizzaList';


function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="logo"><h1><span>BEST</span> PIZZA</h1></div>
        <ul className="menu">
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/pizza">Pizza</Link></li>
          <li><Link to="/clients">Clients</Link></li>
          <li><Link to="/commande">Commande</Link></li>
          <li><Link to="/statistiques">Statistiques</Link></li>
          <li><Link to="/facturation">Facturation</Link></li>

        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/pizza" element={<FORMPIZZA/>} />
        <Route path="/clients" element={<CLIENTFORM/>} />
        <Route path="/commande" element={<COMMANDEFORM/>} />
        <Route path="/statistiques" element={<Statistique />} />
        <Route path="/facturation" element={<FACTURE />} />
        <Route path="/Clients-List" element={<ClientsList />} />
        <Route path="/Commande-List" element={<CommandeList />} />
        <Route path="/Pizza-List" element={< PizzaList/>} />
        

      </Routes>
    </Router>
  );
}

export default App;
