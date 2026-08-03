import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NumericFormat } from "react-number-format";
import { useTransactionsHook } from "../Hooks/FinancesContext";
import IconComponent from "../../../../components/Icon";
import CustomBtn from "../../../Website/Components/CustomBtn";

const ExpenseCard = ({ transaction }: any) => {
  const { deleteExpense } = useTransactionsHook();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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
              <h2 className="font-semibold text-[1.05rem] sm:text-[1.1rem] truncate">
                {transaction?.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-end sm:gap-3">
            <div className="flex items-center gap-2 min-h-8">
              <button
                type="button"
                className={`rounded-full p-2 bg-muted/80 text-foreground/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-0 opacity-100 sm:translate-x-3 sm:opacity-0"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  setIsOpen(true);
                }}
              >
                <IconComponent icon="Pencil" className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={`rounded-full p-2 bg-muted/80 text-foreground/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-destructive/10 hover:text-destructive ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-0 opacity-100 sm:translate-x-3 sm:opacity-0"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  deleteExpense(transaction.id);
                }}
              >
                <IconComponent icon="Trash2" className="h-4 w-4" />
              </button>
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
    </div>
  );
};

export default ExpenseCard;
