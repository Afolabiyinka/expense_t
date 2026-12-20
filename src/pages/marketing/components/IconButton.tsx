import React from "react";
import IconComponent from "../../../components/Icon";
import * as LucideIcons from "lucide-react";

const IconButton = ({
  icon,
  onClick,
}: {
  icon: keyof typeof LucideIcons;
  onClick?: () => void;
}) => {
  return (
    <button className="p-2" onClick={onClick}>
      <IconComponent icon={icon} className="size-7" />
    </button>
  );
};

export default IconButton;
