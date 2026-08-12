// Importa los ganchos useEffect y useState de React para manejar efectos secundarios y el estado local del componente
import { useEffect, useState } from "react";
// Importa la hoja de estilos CSS específica para la barra de navegación
import "./NavBar.css";
// Importa la imagen del logotipo utilizando el alias de ruta (@/ apunta a la carpeta src)
import logo from "@/assets/nobgicono.png";

// Define y exporta por defecto el componente funcional "NavBar"
export default function NavBar() {
  // Declara un estado booleano 'scrolled' (inicialmente falso) para rastrear si el usuario ha hecho scroll hacia abajo
  const [scrolled, setScrolled] = useState(false);

  // Configura un efecto secundario que se ejecuta al montar el componente
  useEffect(() => {
    // Función que evalúa la posición vertical actual del scroll en la ventana
    const handleScroll = () => {
      // Cambia el estado a verdadero si la posición del scroll es mayor a 20 píxeles, de lo contrario falso
      setScrolled(window.scrollY > 20);
    };

    // Agrega un escuchador de eventos al navegador para detectar cuando el usuario hace scroll
    window.addEventListener("scroll", handleScroll);

    // Función de limpieza que elimina el escuchador de eventos al desmontar el componente para evitar fugas de memoria
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // El arreglo vacío [] asegura que este efecto solo se ejecute una vez al cargar la página

  return (
    // Renderiza la etiqueta de navegación con una clase dinámica: cambia entre 'navbar-scrolled' o 'navbar-top' según el estado 'scrolled'
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : "navbar-top"}`}>
      {/* Contenedor para el icono o logotipo izquierdo */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" alt="Papaverso" />
      </div>

      {/* Lista central que contiene los enlaces de navegación rápida a las secciones de la página */}
      <ul className="nav-links">
        <li>
          <a href="#inicio">Inicio</a>
        </li>
        <li>
          <a href="#nosotros">Nosotros</a>
        </li>
        <li>
          <a href="#menu">Menú</a>
        </li>
        <li>
          <a href="#contacto">Contacto</a>
        </li>
      </ul>

      {/* Contenedor para el icono o logotipo derecho (simetría visual en la barra) */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" alt="Papaverso" />
      </div>
    </nav>
  );
}
