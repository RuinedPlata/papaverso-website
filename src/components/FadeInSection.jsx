// Importa el componente 'motion' de la librería de animaciones Framer Motion para habilitar efectos fluidos y basados en física
import { motion } from "framer-motion";

// Define y exporta por defecto el componente funcional "FadeInSection" que sirve como envoltorio animado para cualquier sección o elemento hijo
export default function FadeInSection({ children }) {
  return (
    // Componente animado de Framer Motion que envuelve a los elementos hijos
    <motion.div
      // Estado inicial de la animación: invisible (opacidad 0) y desplazado 40 píxeles hacia abajo
      initial={{ opacity: 0, y: 40 }}
      // Estado al entrar en la ventana visible del navegador: completamente visible y en su posición original (y: 0)
      whileInView={{ opacity: 1, y: 0 }}
      // Configuración de cuándo se activa la animación: 'once: true' para que solo se anime la primera vez que aparece, y 'amount: 0.2' para que se active cuando el 20% del elemento sea visible
      viewport={{ once: true, amount: 0.2 }}
      // Propiedades de transición: duración de 0.6 segundos para que la animación se sienta suave
      transition={{ duration: 0.6 }}
    >
      {/* Renderiza los componentes o elementos hijos que estén dentro de este contenedor animado */}
      {children}
    </motion.div>
  );
}
