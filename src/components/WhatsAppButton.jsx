// Importa el icono de WhatsApp desde la librería 'react-icons' utilizando el set de iconos de FontAwesome (Fa)
import { FaWhatsapp } from "react-icons/fa";

// Define y exporta por defecto el componente funcional "WhatsAppButton" que renderiza un botón flotante de chat rápido
export default function WhatsAppButton() {
  // Almacena el número telefónico de destino en formato internacional (sin símbolos ni espacios) para el enlace de WhatsApp
  const phone = "525614906927"; // tu número real

  return (
    // Enlace hipertexto estructurado como un botón flotante con diseño responsivo y efectos visuales de Tailwind CSS
    <a
      // Construye dinámicamente la URL de WhatsApp con el número telefónico y un mensaje preconfigurado codificado para web
      href={`https://wa.me/${phone}?text=Hola,%20quiero%20hacer%20un%20pedido`}
      // Abre el enlace en una nueva pestaña del navegador
      target="_blank"
      // Atributo de seguridad recomendado al usar target="_blank" para prevenir vulnerabilidades de secuestro de ventana
      rel="noreferrer"
      // Clases de Tailwind: posición fija en la esquina inferior derecha (bottom-5 right-5), capa superior alta (z-50), diseño flexible con espacio entre elementos, forma de píldora redondeada, color de fondo verde brillante, relleno interno, texto blanco, sombra profunda y transiciones fluidas para la escala y cambio de color al pasar el cursor
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-green-600"
      // Etiqueta accesible para lectores de pantalla que describe la función del botón
      aria-label="WhatsApp"
    >
      {/* Renderiza el icono de WhatsApp importado con un tamaño de 50 píxeles */}
      <FaWhatsapp size={50} />

      {/* Texto descriptivo "WhatsApp" que permanece oculto en pantallas móviles pequeñas ('hidden') y se muestra en pantallas medianas en adelante ('sm:inline') con fuente seminegrita */}
      <span className="hidden sm:inline font-semibold">WhatsApp</span>
    </a>
  );
}
