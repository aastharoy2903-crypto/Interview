export const SimTag = ({ label = 'Simulated' }: { label?: string }) => (
  <span className="inline-block align-middle ml-1.5 px-1.5 py-0.5 rounded border border-[#FDE68A] bg-[#FFFBEB] text-[#92400E] text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
    {label}
  </span>
);
