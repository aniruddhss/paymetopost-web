export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative inline-flex h-[22px] w-[22px] sm:h-[26px] sm:w-[26px] items-center justify-center rounded-[6px] bg-gradient-to-br from-[#832BFF] to-[#607CE9] shadow-sm">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="h-[12px] w-[12px] sm:h-[14px] sm:w-[14px]">
          <path fillRule="evenodd" clipRule="evenodd" d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z" fill="white"/>
        </svg>
      </span>
      <span className="text-[16px] sm:text-[18px] font-bold tracking-tight text-[#111827]">Paymetopost</span>
    </span>
  );
}

