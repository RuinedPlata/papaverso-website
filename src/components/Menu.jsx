import "./Menu.css";
import clasicas from "@/assets/clasicas.png";
import multiverso from "@/assets/multiverso.jpeg";
import fries from "@/assets/fries.jpeg";

export default function Menu() {
  return (
    <section className="menu" id="menu">
      <h2 className="menu-title">Nuestro menú:</h2>

      {/* CLÁSICAS */}
      <div className="menu-card">
        <img src={clasicas} alt="Papas clásicas" />
        <div className="menu-container">
          <div className="menu-info">
            <h3>Clásicas:</h3>
            <ul>
              <li>* Natural (Con o sin sal).</li>
              <li>* Sazonada (Pimienta, Paprika y Sal).</li>
            </ul>
          </div>
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Individual — $25</span>
            <span>* Grande — $50</span>
            <span>* ½ Kg — $100</span>
            <span>* 1 Kg — $180</span>
          </div>
        </div>
      </div>

      {/* MULTIVERSO */}
      <div className="menu-card">
        <img src={multiverso} alt="Papas sabores" />
        <div className="menu-container">
          <div className="menu-info">
            <h3>Multiverso:</h3>
            <ul>
              <li>* Crema y especias</li>
              <li>* Cheddar</li>
              <li>* Queso jalapeño</li>
              <li>* Chipotle</li>
              <li>* Adobada</li>
              <li>* Fuego</li>
              <li>* Habanera</li>
              <li>* Pizza</li>
            </ul>
          </div>
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Individual — $35</span>
            <span>* Grande — $70</span>
          </div>
        </div>
      </div>
      
      {/* FRANCESAS */}
      <div className="menu-card">
        <img src={fries} alt="Papas a la francesa" />
        <div className="menu-container">
          <div className="menu-info">
            <h3>Papas a la francesa:</h3>
            <ul>
              <li>* Con Aderezo o Saborizadas</li>
            </ul>
          </div>
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Orden — $60</span>
          </div>
        </div>
      </div>
    </section>
  );
}
