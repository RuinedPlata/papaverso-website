// Importa el componente 'motion' de la librería Framer Motion para habilitar animaciones dinámicas basadas en componentes
import { motion } from "framer-motion";
// Importa la imagen de la papa flotante utilizando el alias de ruta (@/ apunta a la carpeta src)
import floatingPotatoImg from "@/assets/papaversa.png";
// Importa la hoja de estilos CSS específica para este componente de la papa flotante
import "./FloatingPotato.css";

// Define y exporta por defecto el componente funcional "FloatingPotato"
export default function FloatingPotato() {
  return (
    // Renderiza una etiqueta de imagen convertida en un componente animado con Framer Motion
    <motion.img
      // Asigna la fuente de la imagen importada
      src={floatingPotatoImg}
      // Texto alternativo descriptivo para accesibilidad (lectores de pantalla)
      alt="Papa flotante"
      // Asigna la clase CSS "potato" para los estilos de posición, tamaño y sombras
      className="potato"
      // Define las propiedades que van a cambiar de forma animada a lo largo del tiempo
      animate={{
        // Crea un movimiento vertical de flotación: empieza en 0, sube 20 píxeles (-20) y regresa a 0
        y: [0, -20, 0],
        // Crea una sutil rotación pendular: neutra (0), gira 3 grados a un lado, 3 grados al otro y regresa a 0
        rotate: [0, 3, -3, 0],
      }}
      // Configura el comportamiento y la duración de la animación
      transition={{
        // Duración total de un ciclo completo de animación (4 segundos)
        duration: 4,
        // Hace que la animación se repita indefinidamente en bucle infinito
        repeat: Infinity,
        // Suaviza la aceleración y desaceleración al inicio y al final de cada movimiento (efecto flotante orgánico)
        ease: "easeInOut",
      }}
    />
  );
}
