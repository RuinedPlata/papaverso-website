// Importa la hoja de estilos CSS específica para este componente (About)
import "./About.css";
// Importa la imagen de las papas utilizando el alias de ruta (@/ apunta a la carpeta src) para que el empaquetador (Vite) la procese correctamente
import papitas from "@/assets/retocadapapa.png";

// Define y exporta por defecto el componente funcional "About"
export default function About() {
  return (
    // Sección principal de la página de presentación, con la clase CSS "about" y un ID para navegación interna (#about)
    <section className="about" id="about">
      {/* Contenedor principal que organiza los elementos internos (imagen y texto) */}
      <div className="about-container">
        {/* Contenedor específico para la imagen */}
        <div className="about-image">
          {/* Muestra la imagen importada con un texto alternativo descriptivo para accesibilidad (SEO y lectores de pantalla) */}
          <img src={papitas} alt="Papas premium artesanales" />
        </div>

        {/* Contenedor para los textos y características, con la clase "fade-in" para animaciones de entrada */}
        <div className="about-content fade-in">
          {/* Título principal de la sección */}
          <h2>Papas premium hechas para disfrutarse</h2>

          {/* Párrafo descriptivo con la historia o propuesta de valor del negocio de papas */}
          <p>
            Somos un negocio dedicado a la preparación de papas premium,
            elaboradas con ingredientes seleccionados y procesos cuidadosos.
            Ofrecemos papas naturales, chips de sabores y papas a la francesa,
            buscando siempre el equilibrio perfecto entre textura y sabor.
          </p>

          {/* Contenedor secundario para agrupar las etiquetas de características clave */}
          <div className="about-features">
            {/* Elemento individual destacando un atributo del producto con un emoji */}
            <div>🥔 Ingredientes seleccionados</div>
            {/* Elemento individual destacando el proceso de preparación */}
            <div>🔥 Preparación al momento</div>
            {/* Elemento individual destacando la calidad */}
            <div>⭐ Calidad premium</div>
          </div>
        </div>
      </div>
    </section>
  );
}
