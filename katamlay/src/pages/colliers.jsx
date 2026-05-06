import React, { useState } from "react";
import '../chaussures.css';
import collier1 from '../images/collier1.png';
import collier2 from '../images/collier2.png';
import collier3 from '../images/collier3.jpeg';
import collier4 from '../images/collier4.jpeg';
import collier5 from '../images/collier5.jpeg';
import collier6 from '../images/collier6.jpeg';

function Colliers() {
  const [cartItems, setCartItems] = useState([]);
  const [showCard, setShowCard] = useState(false);
  const [confirmation, setConfirmation] = useState(false);

  const products = [
    { id: 1, name: "Collier 1", price: 20000, image: collier1 },
    { id: 2, name: "Collier 2", price: 25000, image: collier2 },
    { id: 3, name: "Collier 3", price: 22000, image: collier3 },
    { id: 4, name: "Collier 4", price: 30000, image: collier4 },
    { id: 5, name: "Collier 5", price: 28000, image: collier5 },
    { id: 6, name: "Collier 6", price: 26000, image: collier6 },
  ];

  const handleSend = (product) => {
    setShowCard(true);
    setConfirmation(false);

    setCartItems(prevItems => {
      const exists = prevItems.find(item => item.id === product.id);
      if (exists) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const handleQuantityChange = (id, value) => {
    const quantity = Math.max(1, parseInt(value) || 1);
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemove = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    if (updated.length === 0) {
      setShowCard(false);
    }
  };

  const handleBuy = () => {
    setCartItems([]);           // Vide la carte
    setConfirmation(true);      // Affiche le message
    setShowCard(true);          // Garde la carte visible
    setTimeout(() => {
      setConfirmation(false);
      setShowCard(false);       // Cache la carte après 3s
    }, 3000);
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {showCard && (
        <div className="Carte">
          <h2 className="carte-title">🛒 Votre Carte</h2>
          <div className="carte-content">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item" style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                marginBottom: '10px',
                borderBottom: '1px solid #ccc',
                paddingBottom: '10px'
              }}>
                <img src={item.image} alt={item.name} style={{ width: "60px", borderRadius: "8px" }} />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{item.name}</p>
                  <p style={{ margin: '4px 0' }}>Prix : {item.price} Ar</p>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    style={{ width: '60px', padding: '4px' }}
                  />
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    backgroundColor: '#e63946',
                    color: 'white',
                    border: 'none',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '18px'
                  }}
                >
                  🗑️
                </button>
              </div>
            ))}

            <hr />
            <p style={{ fontWeight: "bold", fontSize: "16px" }}>
              Total : {total.toLocaleString()} Ar
            </p>

            {confirmation ? (
              <p style={{ fontWeight: 'bold', color: 'green', marginTop: '20px' }}>
                ✅ Merci pour votre commande !
              </p>
            ) : (
              <button onClick={handleBuy} style={{
                marginTop: '20px',
                padding: '10px 20px',
                backgroundColor: '#1e90ff',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%'
              }}>
                ✅ Acheter
              </button>
            )}
          </div>
        </div>
      )}

      <div className="chaussures-container">
        {products.map(product => (
          <div className="chaussure-item" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h1>{product.name}</h1>
            <p>{product.price.toLocaleString()} Ar</p>
            <button onClick={() => handleSend(product)}>Envoyer</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Colliers;
