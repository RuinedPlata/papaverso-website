import "./NavBar.css";
import logo from "@/assets/nobgicono.png";

export default function NavBar() {
  return (
    <nav className="navbar">
      {/* Icono Izquierdo */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" />
      </div>

      {/* Botones Centrales */}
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

      {/* Icono Derecho */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" />
      </div>
    </nav>
  );
}
