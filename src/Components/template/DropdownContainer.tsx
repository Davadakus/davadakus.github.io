import React, { ReactNode, useEffect, useRef } from "react";
import DropdownButton from "../molecule/DropdownButton";
import useDetails from "../useDetails";

interface DropdownContainerProps {
  className?: string;
  topLabel?: string;
  bottomLabel?: string;
  children: (details: boolean, toggleDetails: () => void) => ReactNode;
}

export default function DropdownContainer({
  className = "",
  topLabel,
  bottomLabel,
  children,
}: DropdownContainerProps) {
  const { details, toggleDetails, closeDetails } = useDetails();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when the user clicks anywhere outside this dropdown
  useEffect(() => {
    if (!details) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) closeDetails();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [details]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Buttons and links handle their own clicks
    if ((e.target as HTMLElement).closest("button, a")) return;
    if (window.getSelection()?.toString()) return;
    toggleDetails();
  };

  return (
    <div ref={containerRef} className={`relative [--dropdown-header-h:2.25rem] ${className} ${details ? "" : "cursor-pointer"}`} onClick={handleClick}>
      <div
        className={`relative z-10 flex items-center h-(--dropdown-header-h) bg-neutral-800 pr-1 pl-4 shadow-lg shadow-black/50 transition-opacity duration-300 ease-out ${details ? "opacity-100" : "opacity-0 cursor-default"}`}
        // While hidden, swallow clicks so the invisible bar doesn't open the dropdown
        onClick={(e) => !details && e.stopPropagation()}
      >
      {/* Top Arrow */}
        <div inert={!details}>
          <DropdownButton onClick={toggleDetails} label={topLabel} expanded />
        </div>
      </div>

      {children(details, toggleDetails)}

      {/* Bottom Arrow */}
      {/* Doesnt have functionality to control which dropdown has the label disable yet */}
      {!details && (
        <div className="absolute bottom-3 right-3 text-right text-white transition-opacity duration-300 delay-300 ease-out starting:opacity-0">
          <DropdownButton onClick={toggleDetails} showLabel={false} expanded={details} />
        </div>
      )}
    </div>
  );
}
