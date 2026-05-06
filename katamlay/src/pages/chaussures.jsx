import React, { useState } from "react";
import '../chaussures.css';
import jord1 from '../images/jord1.jpeg';
import jord2 from '../images/jord2.jpeg';
import jord3 from '../images/jord3.jpg';
import jord4 from '../images/jord4.jpg';
import jord5 from '../images/jord5.jpg';
import jord6 from '../images/jord6.jpeg';
import jord8 from '../images/jord8.jpeg';

function Chaussures() {
  const [cartItems, setCartItems] = useState([]);
  const [showCard, setShowCard] = useState(false);
  const [confirmation, setConfirmation] = useState(false);

  const products = [
    { id: 1, name: "Jordan 1", price: 80000, image: jord1 },
    { id: 2, name: "Jordan 2", price: 85000, image: jord2 },
    { id: 3, name: "Jordan 3", price: 90000, image: jord3 },
    { id: 4, name: "Jordan 4", price: 75000, image: jord4 },
    { id: 5, name: "Jordan 5", price: 95000, image: jord5 },
    { id: 6, name: "Jordan 6", price: 98000, image: jord6 },
    { id: 7, name: "Jordan 8", price: 100000, image: jord8 }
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
    setCartItems([]);
    setConfirmation(true);
    setShowCard(true);
    setTimeout(() => {
      setConfirmation(false);
      setShowCard(false);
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

export default Chaussures;
