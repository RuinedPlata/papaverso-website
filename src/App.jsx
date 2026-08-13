// Importa la librería de animación 'framer-motion' para crear elementos animados y transiciones fluidas
import { motion } from "framer-motion";
// Importa componentes de interfaz de usuario reutilizables (Botones, Tarjetas y contenedores)
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
// Importa recursos de imágenes locales correspondientes a las papas y elementos visuales del sitio
import papaImg from "@/assets/papa.png";
import papaImg1 from "@/assets/papa1.png";
import papitas from "@/assets/papasdecolor.png";
// Importa los componentes principales que estructuran las distintas secciones de la aplicación
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import TopBar from "@/components/TopBar";
import FloatingPotato from "@/components/FloatingPotato";
import FadeInSection from "@/components/FadeInSection";
import NavBar from "@/components/NavBar";
import NavbarWrapper from "@/components/NavbarWrapper";
// Importa la hoja de estilos global para la aplicación de PAPAVERSO
import "./App.css";

// Define y exporta por defecto el componente principal "App" que ensambla la estructura completa del sitio web
export default function App() {
  return (
    <>
      {/* Encabezado fijo en la parte superior que contiene la barra superior de avisos y la barra de navegación */}
      <header className="fixed top-0 left-0 z-50 w-full">
        <TopBar />
        <NavBar />
      </header>

      {/* Botón flotante interactivo de WhatsApp ubicado en la esquina inferior derecha para pedidos rápidos */}
      <WhatsAppButton />

      {/* Inicio de la primera sección: Sección Hero principal ("inicio") */}

      {/* <main className="pt-32 sm:pt-28"> */}
      <div className="contenedor-principal">
        <FadeInSection>
          <section id="inicio" className="sectioninicio">
            {/* Partícula decorativa flotante 1 (color primario) */}
            <div className="particle absolute left-20 top-32 h-2 w-2 rounded-full bg-primary" />

            {/* Partícula decorativa flotante 2 (color secundario) */}
            <div className="particle absolute left-1/3 top-52 h-3 w-3 rounded-full bg-secondary" />

            {/* Partícula decorativa flotante 3 (color primario) */}
            <div className="particle absolute right-24 top-40 h-2 w-2 rounded-full bg-primary" />

            {/* Componente que renderiza una papa con animación flotante en la pantalla principal */}
            <FloatingPotato />

            {/* Capa decorativa con efectos de brillo ambiental difuminado en el fondo */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-primary blur-3xl" />
              <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-secondary blur-3xl" />
            </div>

            {/* Contenedor central alineado que estructura el texto principal del Hero */}
            <div className="relative mx-auto flex min-h-[100vh] max-w-7xl items-center px-6 py-20">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                {/* Insignia superior con subtítulo llamativo para la marca */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-4 mt-15 inline-block rounded-full bg-primary/20 px-4 py-2 text-lg font-semibold text-primary"
                >
                  🍟 Las papas más perronas de Querétaro
                </motion.span>

                {/* Título principal de impacto con animación de aparición */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="text-6xl font-black text-foreground leading-tight sm:text-9xl lg:text-7xl"
                >
                  Papas que se antojan
                  <span className="block text-primary">
                    desde la primera vista
                  </span>
                </motion.h1>

                {/* Párrafo descriptivo de la propuesta de valor del negocio */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="mt-6 text-lg text-muted-foreground sm:text-6xl lg:text-3xl"
                >
                  Papas premium, snacks y promociones. Pide por WhatsApp y
                  recíbelo rápido.
                </motion.p>

                {/* Contenedor de botones de llamada a la acción (CTA) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.7 }}
                  className="mt-8 flex flex-wrap gap-4"
                >
                  {/* Botón de enlace directo para realizar un pedido a través de WhatsApp */}
                  <a
                    href="https://wa.me/524421234567?text=Hola,%20quiero%20hacer%20un%20pedido"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-primary px-6 py-3 text-2xl font-bold text-primary-foreground shadow-lg transition hover:scale-105 hover:opacity-90 sm:text-5xl lg:text-2xl"
                  >
                    Pedir ahora
                  </a>

                  {/* Botón de navegación interna para saltar a la sección del menú */}
                  <a
                    href="#menu"
                    className="rounded-xl border border-border px-6 py-3 text-2xl font-semibold text-foreground transition hover:border-primary hover:text-primary sm:text-5xl lg:text-2xl"
                  >
                    Ver menú
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </section>
        </FadeInSection>
      </div>

      {/* Inicio de la segunda sección: "Nosotros" (Información sobre la marca PAPAVERSO) */}
      <FadeInSection>
        <section id="nosotros">
          {" "}
          <About></About>{" "}
        </section>
      </FadeInSection>

      {/* Inicio de la tercera sección: "Menú" (Catálogo de productos y precios) */}
      <FadeInSection>
        <section id="menu">
          {" "}
          <Menu> </Menu>{" "}
        </section>
      </FadeInSection>

      {/* Inicio de la cuarta sección: "Contacto" (Información de ubicación y redes) */}
      <FadeInSection>
        <section id="contacto">
          {" "}
          <Contact> </Contact>{" "}
        </section>
      </FadeInSection>
      {/* </main> */}
    </>
  );
}
