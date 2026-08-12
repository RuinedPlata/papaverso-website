// Importa la hoja de estilos CSS específica para el componente del menú
import "./Menu.css";
// Importa las imágenes de cada categoría de papas utilizando el alias de ruta (@/ apunta a src)
import clasicas from "@/assets/clasicas.png";
import multiverso from "@/assets/multiverso.jpeg";
import fries from "@/assets/fries.jpeg";

// Define y exporta por defecto el componente funcional "Menu"
export default function Menu() {
  return (
    // Sección principal de la página destinada al menú, con clase "menu" e identificador interno "#menu"
    <section className="menu" id="menu">
      {/* Título principal de la sección del menú */}
      <h2 className="menu-title">Nuestro menú:</h2>

      {/* ----------------------------------------- */}
      {/* Tarjeta de categoría: CLÁSICAS */}
      {/* ----------------------------------------- */}
      <div className="menu-card">
        {/* Imagen representativa de las papas clásicas */}
        <img src={clasicas} alt="Papas clásicas" />

        {/* Contenedor flexible que organiza la información de los productos y sus precios */}
        <div className="menu-container">
          {/* Bloque de información con la lista de opciones clásicas */}
          <div className="menu-info">
            <h3>Clásicas:</h3>
            <ul>
              <li>* Natural (Con o sin sal).</li>
              <li>* Sazonada (Pimienta, Paprika y Sal).</li>
            </ul>
          </div>

          {/* Bloque que contiene los tamaños y precios correspondientes a esta categoría */}
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Individual — $25</span>
            <span>* Grande — $50</span>
            <span>* ½ Kg — $100</span>
            <span>* 1 Kg — $180</span>
          </div>
        </div>
      </div>

      {/* ----------------------------------------- */}
      {/* Tarjeta de categoría: MULTIVERSO (Sabores) */}
      {/* ----------------------------------------- */}
      <div className="menu-card">
        {/* Imagen representativa de las papas con sabores */}
        <img src={multiverso} alt="Papas sabores" />

        {/* Contenedor flexible de información y precios */}
        <div className="menu-container">
          {/* Bloque con la lista detallada de los diferentes sabores del multiverso */}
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

          {/* Bloque de precios para las papas de sabores */}
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Individual — $35</span>
            <span>* Grande — $70</span>
          </div>
        </div>
      </div>

      {/* ----------------------------------------- */}
      {/* Tarjeta de categoría: PAPAS A LA FRANCESA */}
      {/* ----------------------------------------- */}
      <div className="menu-card">
        {/* Imagen representativa de las papas a la francesa */}
        <img src={fries} alt="Papas a la francesa" />

        {/* Contenedor flexible de información y precios */}
        <div className="menu-container">
          {/* Bloque de detalles sobre las papas a la francesa */}
          <div className="menu-info">
            <h3>Papas a la francesa:</h3>
            <ul>
              <li>* Con Aderezo o Saborizadas</li>
            </ul>
          </div>

          {/* Bloque con el precio de la orden */}
          <div className="prices">
            <h3 className="menu-info">Precios:</h3>
            <span>* Orden — $60</span>
          </div>
        </div>
      </div>
    </section>
  );
}
