import { FaInfoCircle } from 'react-icons/fa';

export default function GlobalMarquee() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-blue-900 border-b border-white/10 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-3">
        <FaInfoCircle className="shrink-0 text-white" size={14} />
        <div className="marquee-container relative flex-1 overflow-hidden">
          <div className="marquee inline-flex whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
            <span className="mx-12">
              This is a private consultancy self-registration portal for obtaining Food registration. Portal fees are consultancy in nature.
            </span>
            <span className="mx-12">
              This is a private consultancy self-registration portal for obtaining Food registration. Portal fees are consultancy in nature.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}