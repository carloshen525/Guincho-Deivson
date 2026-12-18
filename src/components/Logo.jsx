import { businessInfo } from '../data/content';

export default function Logo({ size = 'normal', className = '' }) {
  const isLarge = size === 'large';
  const markClass = isLarge
    ? 'h-14 w-14 sm:h-16 sm:w-16'
    : 'h-10 w-10 sm:h-10 sm:w-10';
  const nameClass = isLarge
    ? 'text-lg sm:text-xl'
    : 'max-w-[150px] truncate text-[13px] sm:max-w-[230px] sm:text-base md:max-w-none lg:max-w-[250px] xl:max-w-none';
  const cityClass = isLarge ? 'text-[11px]' : 'text-[9px] sm:text-[10px]';

  return (
    <div className={`flex min-w-0 items-center gap-2.5 ${className}`}>
      <img
        src="/images/logo-deivson.png"
        alt={`Logo ${businessInfo.name}`}
        className={`flex-shrink-0 object-contain ${markClass}`}
      />

      <div className="min-w-0 leading-tight">
        <span
          className={`block truncate font-['Montserrat',sans-serif] font-black tracking-tight text-white ${nameClass}`}
        >
          {businessInfo.name}
        </span>
        <span
          className={`block truncate font-semibold uppercase tracking-wider text-neutral-400 ${cityClass}`}
        >
          {businessInfo.cityState}
        </span>
      </div>
    </div>
  );
}
