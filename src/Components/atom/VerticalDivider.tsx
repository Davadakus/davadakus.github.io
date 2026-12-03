interface VerticalDividerProps {
  // Must include a bg-* class: the divider has no colour of its own
  className: string;
}

function VerticalDivider({ className }: VerticalDividerProps) {
  return <div className={`w-[2px] self-stretch ${className}`} />;
}

export default VerticalDivider;
