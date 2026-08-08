import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = "525614906927"; // tu número real

  return (
    <a
      href={`https://wa.me/${phone}?text=Hola,%20quiero%20hacer%20un%20pedido`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-green-600"
      aria-label="WhatsApp"
    >
      <FaWhatsapp size={50} />
      <span className="hidden sm:inline font-semibold">WhatsApp</span>
    </a>
  );
}
