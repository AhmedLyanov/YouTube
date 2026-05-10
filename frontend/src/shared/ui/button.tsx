"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/src/shared/utils/cn";

type Variant =
  | "default"
  | "sidebar"
  | "chip"
  | "outline"
  | "signin";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  variant?: Variant;
};

const variants: Record<Variant, string> = {
  default:
    "text-white hover:opacity-80 py-1.5 px-3 gap-4",

  sidebar:
    "w-full justify-start hover:bg-[#E5E5E5] gap-6",

  chip:
    "bg-[#F2F2F2] hover:bg-[#E5E5E5] py-1.5 px-3 rounded-lg gap-2 shrink-0 whitespace-nowrap",

  outline:
    "border border-[#D3D3D3] hover:bg-[#F2F2F2] gap-4",

  signin:
    "border border-[#D3D3D3] hover:bg-[#DEF1FF] rounded-full gap-1.5 px-3 py-1.5",
};

export default function Button({
  children,
  icon,
  className,
  disabled,
  variant = "default",
  ...props
}: Props) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "flex items-center",
        "px-4 py-2.5",
        "rounded-xl",
        "transition-all duration-200",
        "active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    >
      {icon && (
        <span className="shrink-0">
          {icon}
        </span>
      )}

      {children}
    </button>
  );
}