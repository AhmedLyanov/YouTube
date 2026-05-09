import { cn } from "@/src/shared/utils/cn";

type Variant =
  | "video-title"
  | "video-meta"
  | "sidebar"
  | "chip"
  | "button"
  | "body"
  | "link"
  | "caption"
  | "h1"
  | "h2";

type Weight =
  | "regular"
  | "medium"
  | "semibold"
  | "bold";

type Props = {
  variant?: Variant;
  weight?: Weight;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
};

const variants: Record<Variant, string> = {
  "video-title":
    "text-[16px] leading-[20px] text-[#0F0F0F] font-normal",

  "video-meta":
    "text-[14px] leading-[20px] text-[#606060] font-normal",

  sidebar:
    "text-[16px] leading-[22px] text-[#0F0F0F] font-normal",

  chip:
    "text-[14px] leading-[20px] text-[#0F0F0F] font-medium",

  button:
    "text-[14px] leading-[20px] text-[#0F0F0F] font-medium",

  body:
    "text-[14px] leading-[20px] text-[#0F0F0F] font-normal",

  link:
    "text-[14px] leading-[36px] text-[#065FD4] font-medium",

  caption:
    "text-[12px] leading-[16px] text-[#606060] font-normal",

  h1:
    "text-[32px] leading-[40px] text-[#0F0F0F] font-bold",

  h2:
    "text-[24px] leading-[32px] text-[#0F0F0F] font-semibold",
};

const weights: Record<Weight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export default function Typography({
  variant = "body",
  weight,
  children,
  className,
  as: Component = "p",
}: Props) {
  return (
    <Component
      className={cn(
        "font-['Roboto']",
        variants[variant],
        weight && weights[weight],
        className
      )}
    >
      {children}
    </Component>
  );
}