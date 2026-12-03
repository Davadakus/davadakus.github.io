import type { IconType } from "react-icons";
import { motion } from "motion/react";
import VerticalDivider from "./VerticalDivider";

interface AboutButtonProps {
    icon: IconType;
    label: string;
    onClick?: () => void;
    pressed?: boolean;
    className?: string;
}

export default function AboutButton({ icon: Icon, label, onClick, pressed, className = "" }: AboutButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`relative flex text-left w-fit px-4 py-2 items-center gap-2 rounded-lg bg-neutral-200/75 shadow-[0_0_20px_rgba(0,0,0,0.25)] transition-colors duration-300 cursor-pointer active:bg-neutral-500 ${pressed ? "text-white" : "hover:bg-white"} ${className}`}
        >
            <motion.span
                aria-hidden
                className="absolute inset-0 rounded-lg bg-neutral-800"
                initial={false}
                animate={{
                    clipPath: pressed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
            />
            <span className="relative flex items-center gap-2 self-stretch">
                <Icon />
                <VerticalDivider className={`my-1 transition-colors duration-300 ${pressed ? "bg-red-500" : "bg-neutral-600"}`} />
                <div className="w-20">{label}</div>
            </span>
        </button>
    );
}
