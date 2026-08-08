import { Clock, Phone } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="w-full bg-black text-white text-[11px] sm:text-sm border-b border-white/10">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-3 sm:h-10 sm:px-4">
        
        {/* Horario */}
        <div className="flex items-center gap-1 sm:gap-2 whitespace-nowrap">
          <Clock size={14} className="shrink-0" />
          <span className="truncate">Lun-Dom: 1:00 PM – 10:00 PM</span>
        </div>

        {/* Teléfono */}
        <a
          href="tel:+524421234567"
          className="flex items-center gap-1 sm:gap-2 whitespace-nowrap transition hover:text-yellow-300"
        >
          <Phone size={14} className="shrink-0" />
          <span>442 123 4567</span>
        </a>
      </div>
    </div>
  );
}