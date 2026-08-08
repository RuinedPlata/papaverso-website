import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import papaImg from "@/assets/papa.png";
import papaImg1 from "@/assets/papa1.png";
import papitas from "@/assets/papasdecolor.png";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import TopBar from "@/components/TopBar";
import FloatingPotato from "@/components/FloatingPotato";
import FadeInSection from "@/components/FadeInSection";
import NavBar from "@/components/NavBar";
import NavbarWrapper from "@/components/NavbarWrapper";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full">
        <NavbarWrapper>
          <TopBar />
          <div className="bg-black/70 backdrop-blur-md border-b border-white/10">
            <NavBar />
          </div>
        </NavbarWrapper>
      </header>

      <WhatsAppButton />

      {/* Inicio de la primera seccion */}

      <main className="pt-32 sm:pt-28">
        <div className="contenedor-principal">
          <FadeInSection>
            <section id="inicio" className="sectioninicio">
              <div className="particle absolute left-20 top-32 h-2 w-2 rounded-full bg-yellow-300" />
              <div className="particle absolute left-1/3 top-52 h-3 w-3 rounded-full bg-orange-400" />
              <div className="particle absolute right-24 top-40 h-2 w-2 rounded-full bg-yellow-200" />
              <FloatingPotato />

              {/* brillo de fondo */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-yellow-400 blur-3xl" />
                <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-orange-500 blur-3xl" />
              </div>

              <div className="relative mx-auto flex min-h-[100vh] max-w-7xl items-center px-6 py-20">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-4 inline-block rounded-full bg-yellow-400/20 px-4 py-2 text-sm font-semibold text-yellow-300"
                  >
                    🍟 Las papas más perronas de Querétaro
                  </motion.span>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    className="text-5xl font-black text-zinc-100 leading-tight sm:text-6xl lg:text-7xl"
                  >
                    Papas que se antojan
                    <span className="block text-yellow-400">
                      desde la primera vista
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    className="mt-6 text-lg text-zinc-300 sm:text-xl"
                  >
                    Papas premium, snacks y promociones. Pide por WhatsApp y
                    recíbelo rápido.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="mt-8 flex flex-wrap gap-4"
                  >
                    <a
                      href="https://wa.me/524421234567?text=Hola,%20quiero%20hacer%20un%20pedido"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg transition hover:scale-105 hover:bg-yellow-300"
                    >
                      Pedir ahora
                    </a>

                    <a
                      href="#menu"
                      className="rounded-xl border border-zinc-700 px-6 py-3 text-lg font-semibold text-white transition hover:border-yellow-400 hover:text-yellow-300"
                    >
                      Ver menú
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            </section>
          </FadeInSection>
        </div>

        {/* Inicio de la segunda seccion "Nosotros" */}

        <FadeInSection>
          <section id="nosotros">
            {" "}
            <About></About>{" "}
          </section>
        </FadeInSection>

        {/* Inicio de la tercera seccion "Menu" */}
        <FadeInSection>
          <section id="menu">
            {" "}
            <Menu> </Menu>{" "}
          </section>
        </FadeInSection>

        {/* Inicio de la cuarta seccion "Contacto" */}
        <FadeInSection>
          <section id="contacto">
            {" "}
            <Contact> </Contact>{" "}
          </section>
        </FadeInSection>
      </main>
    </>
  );
}
