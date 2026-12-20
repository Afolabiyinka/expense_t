import { motion } from "framer-motion";
import * as LucideIcon from "lucide-react";
import type { MouseEventHandler } from "react";
import { Link } from "react-router-dom";
import IconComponent from "../../../components/Icon";

interface ButtonProps {
  text?: string;
  startIcon?: keyof typeof LucideIcon;
  endIcon?: keyof typeof LucideIcon;
  linkpath?: any;
  type?: "submit" | "reset" | "button";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  loading?: boolean;
  variant?: "destructive" | "solid" | "outline";
}

const CustomBtn = ({
  text,
  startIcon,
  endIcon,
  linkpath,
  type,
  disabled,
  loading = false,
  onClick,
  variant = "solid",
}: ButtonProps) => {
  const baseClasses = `
group/button inline-flex shrink-0 items-center justify-center rounded-4xl gap-3 bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 p-3 px-10
  `;

  const variantClasses =
    variant === "solid"
      ? "bg-primary text-background"
      : variant === "outline"
        ? "border  text-muted-foreground bg-transparent hover:bg-primary/5"
        : "text-white bg-destructive";

  const content = (
    <>
      {(startIcon || loading) && (
        <IconComponent
          icon={loading ? "Loader2" : startIcon}
          className={loading ? "animate-spin" : undefined}
        />
      )}
      {text && <span className="">{text}</span>}
      {endIcon && <IconComponent icon={endIcon} />}
    </>
  );

  const button = (
    <motion.button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`group ${baseClasses} ${variantClasses}`}
    >
      {content}
    </motion.button>
  );

  return linkpath ? (
    <Link to={linkpath} className="block w-full">
      {button}
    </Link>
  ) : (
    button
  );
};

export default CustomBtn;
