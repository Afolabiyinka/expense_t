import React from "react";
import { motion } from "framer-motion";
import IconComponent from "../../../../components/Icon";
import { Tooltip } from "@mui/material";
import { Loader2, Trash } from "lucide-react";
import type { categoriesProps } from "../../../../modules/main/hooks/FinancesContext";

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
        <Tooltip title="Edit category" placement="top">
          <button
            type="button"
            aria-label={`Edit ${category.title}`}
            onClick={onEdit}
            className="p-2 rounded-full h-10 w-10 flex justify-center items-center hover:bg-m-gray/10"
          >
            <IconComponent icon="Pencil" className="h-5 w-5" />
          </button>
        </Tooltip>
        <Tooltip title="Delete category" placement="top">
          <button
            type="button"
            aria-label={`Delete ${category.title}`}
            onClick={() => void handleDelete()}
            disabled={isDeleting}
            aria-busy={isDeleting}
            className="p-2 rounded-full h-10 w-10 flex justify-center items-center hover:bg-m-gray/10"
          >
            {isDeleting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Trash color="red" className="stroke-[1.5px]" />
            )}
          </button>
        </Tooltip>
      </span>
    </motion.span>
  );
};

export default Categorycard;
