import { motion } from "framer-motion";
import * as LucideIcon from "lucide-react";
import { Link } from "react-router-dom";
import IconComponent from "../../../components/Icon";

interface ButtonProps {
  text?: string;
  startIcon?: keyof typeof LucideIcon;
  endIcon?: keyof typeof LucideIcon;
  linkpath?: any;
  type?: "submit" | "reset" | "button";
  onClick?: () => void;
  disabled?: boolean;
  variant?: "destructive" | "solid" | "outline";
}

const CustomBtn = ({
  text,
  startIcon,
  endIcon,
  linkpath,
  type,
  disabled,
  onClick,
  variant = "solid",
}: ButtonProps) => {
  const baseClasses = `
  p-3 px-10 
  focus-visible:border-ring focus-visible:ring-ring/50  gap-2 cursor-pointer aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-full bg-clip-padding text-sm font-medium focus-visible:ring-[3px] aria-invalid:ring-[3px] [&_svg:not([class*='size-'])]:size-4 inline-flex items-center justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none shrink-0 [&_svg]:shrink-0 outline-none group/button select-none
  `;

  const variantClasses =
    variant === "solid"
      ? "bg-primary text-white"
      : variant === "outline"
        ? "border border-2 text-m-accent bg-tranparent hover:bg-primary/5"
        : "text-white bg-destructive";

  const content = (
    <>
      {startIcon && <IconComponent icon={startIcon} />}
      {text && <span className="">{text}</span>}
      {endIcon && <IconComponent icon={endIcon} />}
    </>
  );

  const button = (
    <motion.button
      type={type}
      disabled={disabled}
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
