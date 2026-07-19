import React from "react";
import * as LucideIcons from "lucide-react";

interface IconProps {
  icon?: keyof typeof LucideIcons;
  className?: string;
  onClick?: () => void;
}

const IconComponent = ({ icon, className, onClick }: IconProps) => {
  if (!icon) return null;
  const Icon = LucideIcons[icon] as React.FC<React.SVGProps<SVGSVGElement>>;
  if (!Icon) return null;
  return <Icon className={`${className} stroke-[1.5px]`} onClick={onClick} />;
};

export default IconComponent;
