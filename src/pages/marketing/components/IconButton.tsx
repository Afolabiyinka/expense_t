import type { ComponentProps } from "react";
import * as LucideIcons from "lucide-react";
import IconComponent from "../../../components/Icon";
import { Button } from "@/components/ui/button";

interface IconButtonProps
  extends Omit<ComponentProps<typeof Button>, "children" | "size" | "variant"> {
  icon: keyof typeof LucideIcons;
}

const IconButton = ({ icon, ...buttonProps }: IconButtonProps) => (
  <Button variant="ghost" size="icon" type="button" {...buttonProps}>
    <IconComponent icon={icon} className="size-5" />
  </Button>
);

export default IconButton;
