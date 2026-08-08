import "./Contact.css";
import qr from "@/assets/qr.png";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Haz tu pedido en segundos</h2>
      <p className="contact-subtitle">
        Escríbenos por WhatsApp o visítanos. Estamos listos para llevarte al
        universo del sabor.
      </p>

      <div className="contact-container">
        {/* INFO */}
        <div className="contact-info">
          <a
            href="https://wa.me/525614906927?text=Hola,%20quiero%20hacer%20un%20pedido"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-main"
          >
            💬 Pedir por WhatsApp
          </a>

          <img src={qr} alt="QR WhatsApp" className="qr" />

          <div className="contact-data">
            <p>
              <strong>📞 Teléfono: </strong> +52 5614887830
            </p>
            <p>
              <strong>📍 Dirección:</strong> Puertas de oyamel #142
            </p>
            <p>
              <strong>✉️ Correo:</strong> papaversoqro@gmail.com
            </p>
            <p>
              <strong>📸 Instagram:</strong>{" "}
              <a href="https://instagram.com/papaversoqro" target="_blank">
                @papaversoqro
              </a>
            </p>
          </div>
        </div>

        {/* MAPA */}
        <div className="contact-map">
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
