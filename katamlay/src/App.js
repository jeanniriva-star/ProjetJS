import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Acceuil from './pages/Acceuil';
import Lunettes from './pages/lunettes';
import Colliers from './pages/colliers';
import Chaussures from './pages/chaussures';
import './App.css';


function HeaderWithBackButton() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <h1>👟 KATAMLAY - Boutique de Mode</h1>
      <nav>
        <a href="/Chaussures">Chaussures</a>
        <a href="/Colliers">Colliers</a>
        <a href="/Lunettes">Lunettes</a>
      
        <button onClick={() => navigate("/Acceuil")} className="back-button">
          ← Back 
        </button>
      </nav>
    </header>
  );
}

// App principal
function App() {
  return (
    <Router>
      <HeaderWithBackButton />

      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/Acceuil" element={<Acceuil />} />
        <Route path="/Chaussures" element={<Chaussures />} />
        <Route path="/Colliers" element={<Colliers />} />
        <Route path="/Lunettes" element={<Lunettes />} />
      </Routes>
    </Router>
  );
}

export default App;
