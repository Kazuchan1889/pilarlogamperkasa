import { clientSectors } from '../data/companyData';

export default function ClientMarquee() {
  const allClients = clientSectors.flatMap((s) => s.clients);
  const half = Math.ceil(allClients.length / 2);
  const row1 = allClients.slice(0, half);
  const row2 = allClients.slice(half);

  return (
    <div className="marquee-wrapper space-y-2.5 sm:space-y-3.5 overflow-hidden marquee-mask select-none">
      {/* Row 1 */}
      <div className="animate-marquee-left gap-2.5 sm:gap-3.5">
        {[...row1, ...row1].map((name, idx) => (
          <div
            key={`r1-${idx}`}
            className="mx-1 sm:mx-1.5 px-3.5 py-2 sm:px-5 sm:py-3 bg-white border border-slate-200/80 rounded-lg text-xs sm:text-sm font-medium text-slate-700 whitespace-nowrap shadow-[0_1px_2px_rgba(11,37,78,0.04)] hover:border-[#004EA2]/50 hover:text-[#0B254E] transition-colors"
          >
            {name}
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div className="animate-marquee-right gap-2.5 sm:gap-3.5">
        {[...row2, ...row2].map((name, idx) => (
          <div
            key={`r2-${idx}`}
            className="mx-1 sm:mx-1.5 px-3.5 py-2 sm:px-5 sm:py-3 bg-white border border-slate-200/80 rounded-lg text-xs sm:text-sm font-medium text-slate-700 whitespace-nowrap shadow-[0_1px_2px_rgba(11,37,78,0.04)] hover:border-[#E59A1A]/60 hover:text-[#0B254E] transition-colors"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
