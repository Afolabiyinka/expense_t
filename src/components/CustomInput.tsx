import * as LucideIcon from "lucide-react";
import { useState, type InputHTMLAttributes } from "react";
import IconComponent from "./Icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  startIcon: keyof typeof LucideIcon;
  onChange?: (val: string) => void;
  value: string | undefined;
}

const CustomInput = ({
  startIcon,
  type,
  onChange,
  value,
  className,
  required = true,
  ...inputProps
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex w-full items-center gap-2 rounded-full border border-input px-4 focus-within:ring-2 focus-within:ring-ring/50">
      <IconComponent icon={startIcon} className="size-5" />
      <Input
        {...inputProps}
        required={required}
        className={`h-11 flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 ${className ?? ""}`}
        type={type === "password" && showPassword ? "text" : type}
        onChange={(event) => onChange?.(event.target.value)}
        value={value}
      />
      {type === "password" && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword((visible) => !visible)}
        >
          <IconComponent icon={showPassword ? "Eye" : "EyeClosed"} />
        </Button>
      )}
    </div>
  );
};

export default CustomInput;
