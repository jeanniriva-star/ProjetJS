import React from 'react';
import { Link } from 'react-router-dom';
import jord3 from '../images/jord3.jpg';
import collier6 from '../images/collier6.jpeg';
import lunette8 from '../images/lunette8.jpeg';
import '../Acceuil.css';

function Acceuil(){
    return(
        <>
   <div className='container'>

  {/* Première section : image à droite */}
  <section className='section chaussures' id='chaussures'>
    <div className='text'>
      <h1 className='rotate-on-hover'><span>AiR</span>JoRdAn</h1>
      <p className="typing-effect">Les plus aimés du monde entier 💖</p>
       <Link to="/chaussures"><button>Découvrir</button></Link>
    </div>
    <div className='image'>
      <img src={jord3} alt="hight quality" />
    </div>
  </section>

  {/* Deuxième section : image à gauche (ordre inversé) */}
  <section className='section reverse' id='colliers'>
    <div className='image'>
      <img src={collier6} alt="hight quality" />
    </div>
    <div className='text'>
      <h1 className='rotate-on-hover'>Des colliers</h1>
      <p className="typing-effect">Cadeaux spéciaux pour ton aimé 💍!</p>
       <Link to="/colliers"><button>Découvrir</button></Link>
    </div>
  </section>

  {/* Troisième section : image à droite */}
  <section className='section lunettes' id='lunettes'>
    <div className='text'>
      <h1 className='rotate-on-hover'>Des lunettes</h1>
      <p className="typing-effect">Visions et catalogues favoris 😎!</p>
       <Link to="/lunettes"><button>Découvrir</button></Link>
    </div>
    <div className='image'>
      <img src={lunette8} alt="hight quality" />
    </div>
  </section>

</div>


        </>
    );
}
export default Acceuil;