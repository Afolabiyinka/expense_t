import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NumericFormat } from "react-number-format";
import { Loader2 } from "lucide-react";
import IconComponent from "../../../components/Icon";
import type { transactionsProps } from "../hooks/FinancesContext";
import EditTransactionModal from "./EditTransactionModal";
import { Button } from "@/components/ui/button";

const ExpenseCard = ({
  transaction,
  onDelete,
}: {
  transaction: transactionsProps;
  onDelete: () => Promise<void>;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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
    <div
      className="border rounded-3xl overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="cursor-pointer p-4"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between relative w-full text-foreground">
          <div className="flex gap-3 items-center min-w-0 flex-1">
            <div className="rounded-full p-3 flex justify-center items-center bg-muted shrink-0">
              <IconComponent icon={transaction.icon} />
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="text-xl truncate">{transaction?.name}</h2>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-end sm:gap-3">
            <div className="flex items-center gap-2 min-h-8">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={`size-9 rounded-full bg-muted/80 p-2 text-foreground/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-0 opacity-100 sm:translate-x-3 sm:opacity-0"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  setIsEditing(true);
                }}
                aria-label="Edit transaction"
              >
                <IconComponent icon="Pencil" className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={`size-9 rounded-full bg-muted/80 p-2 text-foreground/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-destructive/10 hover:text-destructive ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-0 opacity-100 sm:translate-x-3 sm:opacity-0"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  void handleDelete();
                }}
                aria-label="Delete transaction"
                disabled={isDeleting}
                aria-busy={isDeleting}
              >
                {isDeleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <IconComponent icon="Trash2" className="h-4 w-4" />
                )}
              </Button>
            </div>

            <NumericFormat
              value={transaction?.amount || 0}
              thousandSeparator
              prefix="₦"
              displayType="text"
              className={`text-sm sm:text-md tracking-tight font-medium whitespace-nowrap ${
                transaction?.status ? "text-red-600" : "text-green-500"
              }`}
            />
            <span
              className={`text-lg transition-transform duration-200 shrink-0 ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              ▾
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="w-full justify-between flex gap-8 items-center p-4 ml-3">
              <p>{transaction.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <EditTransactionModal
        transaction={transaction}
        open={isEditing}
        onClose={() => setIsEditing(false)}
      />
    </div>
  );
};

export default ExpenseCard;
