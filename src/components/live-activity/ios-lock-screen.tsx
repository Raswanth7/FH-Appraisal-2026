export function IosLockScreen() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#3a2a2d_0%,#16121a_55%,#0b0b0c_100%)] text-white">
      <div className="flex items-center justify-between px-9 pt-[18px] text-[15px] font-semibold">
        <span>9:41</span>
        <span className="text-[11px] tracking-widest">●●●</span>
      </div>
      <p className="mt-[120px] text-center text-lg font-medium text-white/80">Saturday 20 December</p>
      <p className="text-center text-[96px] leading-none font-semibold tracking-tight">9:41</p>
    </div>
  );
}
