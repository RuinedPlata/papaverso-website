import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import papaImg from "@/assets/papa.png";
import papaImg1 from "@/assets/papa1.png";
import logo from "@/assets/nobgicono.png";
import papitas from "@/assets/papasdecolor.png";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";


import "./App.css";

export default function App(){
return( 
  <><div className="contenedor-principal">

    {/* Inicio de la primera seccion */}
    <section id="inicio" className="hero-section">

    {/* Nav-Bar*/}
    <nav className="navbar">


      {/* Icono Izquierdo */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" />
      </div>


      {/* Botones Centrales */}
      <ul className="nav-links">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#nosotros">Acerca de nosotros</a></li>
        <li><a href="#menu">Menú</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>

      {/* Icono Derecho */}
      <div className="nav-icon">
        <img src={logo} className="icon-img" />
      </div>
    </nav>


      {/* Texto de bienvenida */}
      <div className="hero-content">
          <p className="hero-text-small">Bienvenido a</p>
          <h1 className="hero-title">PAPAVERSO</h1>
          <img src={papitas} className="hero-image" />
          <p className="hero-text-small">Un universo de sabores</p>
        </div>
    </section>
  </div>
  

 {/* Inicio de la segunda seccion "Nosotros" */}
<section id="nosotros"> <About></About> </section>

{/* Inicio de la tercera seccion "Menu" */}
<section id="menu"> <Menu> </Menu> </section>

{/* Inicio de la cuarta seccion "Contacto" */}
<section id="contacto"> <Contact> </Contact>  </section>

</>
);


}