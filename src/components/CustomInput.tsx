import * as LucideIcon from "lucide-react";
import React from "react";
import IconComponent from "./Icon";

interface InputProps {
  startIcon: keyof typeof LucideIcon;
  type?: string;
  placeholder?: string;
  id?: string;
  minLength?: number;
  onChange?: (val: string) => void;
  value: string | undefined;
}

const CustomInput = ({
  startIcon,
  placeholder,
  type,
  id,
  minLength,
  onChange,
  value,
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <span className="w-full flex p-3.5 items-center px-4 gap-2 rounded-4xl border">
      <IconComponent icon={startIcon} className="size-5" />
      <input
        id={id}
        required
        minLength={minLength}
        className="h-full w-full border-0 outline-0  text-sm"
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        type={type === "password" && showPassword ? "text" : type}
        {...props}
        value={value}
      />
      {type === "password" && (
        <IconComponent
          onClick={() => setShowPassword(!showPassword)}
          icon={showPassword ? "Eye" : "EyeClosed"}
        />
      )}
    </span>
  );
};

export default CustomInput;
