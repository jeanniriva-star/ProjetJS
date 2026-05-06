import React from 'react';
import image1 from '../images/image1.jpeg';
import image2 from  '../images/image2.jpeg';
import image3 from  '../images/image3.jpeg';
import image7 from  '../images/image7.png';
import '../style.css';

function Accueil() {
  return (
    <>
    <section className="content">
  <div className="content-container">
    <div className="text">
      <h1>LA GASTRONOMIE PIZZA</h1>
      <p>
        Que vous soyez un amoureux des recettes <br />
        généreuses ou que vous cherchiez à découvrir <br />
        de nouvelles inspirations,<br />
        vous êtes au bon endroit
      </p>
      <button>DECOUVRIR</button>
    </div>
    <div className="image-side">
      <img src={image7} alt="Pizza accueil" style={{ width: '600px', borderRadius: '40px' , height:'500px'}} />
    </div>
  </div>
</section>


      <h1 style={{ color: 'rgb(6, 6, 115)' }}>Nos meilleures ventes</h1>

      <section className="section_produits">
        <div className="produits">
          <div className="carte">
            <div className="image">
              <img src={image1} alt="Margherita" />
            </div>
            <div className="desc"><b></b></div>
            <div className="titre">Margherita</div>
            <div className="box">
              <div className="prix">28000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>

          <div className="carte">
            <div className="image">
              <img src={image2} alt="Spéciale Fumée" />
            </div>
            <div className="desc"><b>Pizza</b></div>
            <div className="titre">Spéciale Fumée</div>
            <div className="box">
              <div className="prix">10000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>

          <div className="carte">
            <div className="image">
              <img src={image3} alt="Spéciale Fumée" />
            </div>
            <div className="desc"><b>Pizza</b></div>
            <div className="titre">Spéciale Fumée</div>
            <div className="box">
              <div className="prix">75000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section_produits">
        <div className="produits">
          <div className="carte">
            <div className="image">
              <img src={image2} alt="Spéciale Fumée" />
            </div>
            <div className="desc"><b>Pizza</b></div>
            <div className="titre">Spéciale Fumée</div>
            <div className="box">
              <div className="prix">30000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>

          <div className="carte">
            <div className="image">
              <img src={image3} alt="Margherita" />
            </div>
            <div className="desc"><b>Pizza</b></div>
            <div className="titre">Margherita</div>
            <div className="box">
              <div className="prix">15000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>

          <div className="carte">
            <div className="image">
              <img src={image1} alt="Margherita" />
            </div>
            <div className="desc"><b>Pizza</b></div>
            <div className="titre">Margherita</div>
            <div className="box">
              <div className="prix">90000 AR</div>
              <button className="achat">
                <a href="/pizza">Acheter</a>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Accueil;
