import * as LucideIcon from "lucide-react";
import type { MouseEventHandler } from "react";
import { Link, type To } from "react-router-dom";
import IconComponent from "../../../components/Icon";
import { Button } from "@/components/ui/button";

interface ButtonProps {
  text?: string;
  startIcon?: keyof typeof LucideIcon;
  endIcon?: keyof typeof LucideIcon;
  linkpath?: To;
  type?: "submit" | "reset" | "button";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  loading?: boolean;
  variant?: "destructive" | "solid" | "outline";
  ariaExpanded?: boolean;
  ariaControls?: string;
}

const CustomBtn = ({
  text,
  startIcon,
  endIcon,
  linkpath,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  variant = "solid",
  ariaExpanded,
  ariaControls,
}: ButtonProps) => {
  const content = (
    <>
      {(startIcon || loading) && (
        <IconComponent
          icon={loading ? "Loader2" : startIcon}
          className={loading ? "animate-spin" : undefined}
        />
      )}
      {text && <span>{text}</span>}
      {endIcon && <IconComponent icon={endIcon} />}
    </>
  );
  const buttonVariant =
    variant === "solid" ? "default" : variant;
  const className = "h-auto rounded-full px-8 py-3";

  if (linkpath) {
    return (
      <Button
        asChild
        variant={buttonVariant}
        className={className}
        aria-busy={loading || undefined}
      >
        <Link
          to={linkpath}
          aria-disabled={disabled || loading || undefined}
          tabIndex={disabled || loading ? -1 : undefined}
          onClick={(event) => {
            if (disabled || loading) event.preventDefault();
          }}
        >
          {content}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      type={type}
      variant={buttonVariant}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      onClick={onClick}
    >
      {content}
    </Button>
  );
};

export default CustomBtn;
