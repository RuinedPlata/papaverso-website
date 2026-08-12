// Importa la hoja de estilos CSS específica para este componente de contacto
import "./Contact.css";
// Importa la imagen del código QR usando el alias de ruta (@/ apunta a la carpeta src)
import qr from "@/assets/qr.png";

// Define y exporta por defecto el componente funcional "Contact"
export default function Contact() {
  return (
    // Sección principal de la página destinada al contacto, con clase "contact" e ID interno "#contact"
    <section className="contact" id="contact">
      {/* Título principal de la sección de contacto */}
      <h2>Haz tu pedido en segundos</h2>

      {/* Subtítulo descriptivo con una llamada a la acción amigable sobre la marca */}
      <p className="contact-subtitle">
        Escríbenos por WhatsApp o visítanos. Estamos listos para llevarte al
        universo del sabor.
      </p>

      {/* Contenedor principal que organiza la información y el mapa en columnas */}
      <div className="contact-container">
        {/* Columna izquierda: Información de contacto (botones, QR y datos) */}
        <div className="contact-info">
          {/* Enlace con diseño de botón estilizado que abre un chat directo de WhatsApp con un mensaje preconfigurado */}
          <a
            href="https://wa.me/525614906927?text=Hola,%20quiero%20hacer%20un%20pedido"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-main"
          >
            💬 Pedir por WhatsApp
          </a>

          {/* Muestra la imagen del código QR importada previamente para escaneo rápido */}
          <img src={qr} alt="QR WhatsApp" className="qr" />

          {/* Contenedor que agrupa los datos de contacto textuales y redes sociales */}
          <div className="contact-data">
            {/* Elemento de texto para el número telefónico de contacto */}
            <p>
              <strong>📞 Teléfono: </strong> +52 5614887830
            </p>

            {/* Elemento de texto para la dirección física del establecimiento */}
            <p>
              <strong>📍 Dirección:</strong> Puertas de oyamel #142
            </p>

            {/* Elemento de texto para el correo electrónico de soporte o pedidos */}
            <p>
              <strong>✉️ Correo:</strong> papaversoqro@gmail.com
            </p>

            {/* Enlace directo a la cuenta de Instagram del negocio */}
            <p>
              <strong>📸 Instagram:</strong>{" "}
              <a
                href="https://instagram.com/papaversoqro"
                target="_blank"
                rel="noreferrer"
              >
                @papaversoqro
              </a>
            </p>
          </div>
        </div>

        {/* Columna derecha: Contenedor para el mapa interactivo de ubicación */}
        <div className="contact-map">
          {/* Iframe que incrusta el mapa de Google Maps con las coordenadas del local */}
          <iframe
            title="Mapa"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d806.4533300759947!2d-100.4814167228714!3d20.667552196315505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d351b718d99e93%3A0x66fceee9070963d8!2sPuertas%20del%20Oyamel!5e0!3m2!1ses-419!2smx!4v1768797471860!5m2!1ses-419!2smx"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
