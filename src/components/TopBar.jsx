import { Clock, Phone } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="w-full bg-black text-white text-xs sm:text-sm fixed top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-1 px-3 py-2 sm:flex-row sm:justify-between sm:gap-0 sm:px-4">
        
        {/* Horario */}
        <div className="flex items-center gap-2 text-center font-weight-absolute">
          <Clock size={14} className="shrink-0" />
          <span>Lun-Dom: 1:00 PM – 10:00 PM</span>
        </div>

        {/* Teléfono */}
        <a
          href="tel:+525614906927"
          className="flex items-center gap-2 text-center transition hover:text-yellow-300"
        >
          <Phone size={14} className="shrink-0" />
          <span>56 1490 6927</span>
        </a>
      </div>
    </div>
  );
}