import "./About.css";
import papitas from "@/assets/retocadapapa.png";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img src={papitas} alt="Papas premium artesanales" />
        </div>

        <div className="about-content fade-in">
          <h2>Papas premium hechas para disfrutarse</h2>

          <p>
            Somos un negocio dedicado a la preparación de papas premium,
            elaboradas con ingredientes seleccionados y procesos cuidadosos.
            Ofrecemos papas naturales, chips de sabores y papas a la francesa,
            buscando siempre el equilibrio perfecto entre textura y sabor.
          </p>

          <div className="about-features">
            <div>🥔 Ingredientes seleccionados</div>
            <div>🔥 Preparación al momento</div>
            <div>⭐ Calidad premium</div>
          </div>
        </div>

      </div>
    </section>
  );
}