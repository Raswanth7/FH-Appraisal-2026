type IosStatusBarProps = {
  dark: boolean;
};

export function IosStatusBar({ dark }: IosStatusBarProps) {
  const ink = dark ? "#fff" : "#000";

  return (
    <div
      className="flex h-[13cqw] shrink-0 items-center justify-between px-[8cqw] pt-[1cqw] font-sans font-semibold"
      style={{ color: ink, fontSize: "4.6cqw" }}
    >
      <span className="w-[22cqw] text-center tracking-tight">9:41</span>
      <span className="flex w-[22cqw] items-center justify-center gap-[1.4cqw]">
        <svg viewBox="0 0 18 12" className="h-[3.4cqw]" fill={ink} aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[3.4cqw]" fill={ink} aria-hidden>
          <path d="M8 2.4c2.3 0 4.4.9 6 2.4l1.3-1.4A10.5 10.5 0 0 0 8 .4C5.2.4 2.6 1.5.7 3.4L2 4.8a8.5 8.5 0 0 1 6-2.4Z" />
          <path d="M8 6c1.3 0 2.5.5 3.4 1.3l1.4-1.4A7 7 0 0 0 8 4a7 7 0 0 0-4.8 1.9l1.4 1.4C5.5 6.5 6.7 6 8 6Z" />
          <circle cx="8" cy="10" r="1.9" />
        </svg>
        <svg viewBox="0 0 27 13" className="h-[3.6cqw]" aria-hidden>
          <rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke={ink} strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2" fill={ink} />
          <path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill={ink} fillOpacity=".5" />
        </svg>
      </span>
    </div>
  );
}
