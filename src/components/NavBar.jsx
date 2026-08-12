import { useEffect, useState } from 'react';
import './NavBar.css';
import logo from '@/assets/nobgicono.png';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : 'navbar-top'}`}>
      {/* Icono Izquierdo */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" alt="Papaverso" />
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
        <img src={logo} className="icon-img" alt="Papaverso" />
      </div>
    </nav>
  );
}