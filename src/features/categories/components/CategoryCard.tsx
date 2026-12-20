import React from "react";
import { motion } from "framer-motion";
import IconComponent from "../../../components/Icon";
import { Loader2, Trash } from "lucide-react";
import type { categoriesProps } from "../../finance/hooks/FinancesContext";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CategoryCardProps {
  category: categoriesProps;
  onEdit: () => void;
  onDelete: () => Promise<void>;
}

const Categorycard = ({ category, onEdit, onDelete }: CategoryCardProps) => {
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <motion.span
      initial={{ x: -20 }}
      animate={{ x: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      key={category.id}
      className="flex gap-5  rounded-full p-3  items-center w-full justify-between  cursor-pointer border"
    >
      <span className="flex items-center justify-center gap-2 h-full">
        <span className="bg-background/50 p-3 rounded-full flex justify-center items-center">
          <IconComponent icon={category.icon} className="h-5 w-5" />
        </span>
        <h1>{category.title}</h1>
      </span>

      <span className="flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Edit ${category.title}`}
              onClick={onEdit}
              className="size-10 rounded-full"
            >
              <IconComponent icon="Pencil" className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Edit category</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Delete ${category.title}`}
              onClick={() => void handleDelete()}
              disabled={isDeleting}
              aria-busy={isDeleting}
              className="size-10 rounded-full text-destructive hover:text-destructive"
            >
              {isDeleting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Trash className="stroke-[1.5px]" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Delete category</TooltipContent>
        </Tooltip>
      </span>
    </motion.span>
  );
};

export default Categorycard;
