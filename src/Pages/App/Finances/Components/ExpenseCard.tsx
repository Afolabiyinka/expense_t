import { motion, AnimatePresence } from "framer-motion";
import {
  Tooltip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";

import { NumericFormat } from "react-number-format";
import { useTransactionsHook } from "../Hooks/FinancesContext";
import IconComponent from "../../../../components/Icon";
import CustomBtn from "../../../Website/Components/CustomBtn";

const ExpenseCard = ({ transaction }: any) => {
  const { deleteExpense } = useTransactionsHook();

  return (
    <div className="border rounded-2xl">
      <Accordion
        sx={{
          boxShadow: "none",
          background: "inherit",
        }}
      >
        <AccordionSummary>
          <div className="flex items-center justify-between gap-4 relative w-full">
            <div className="flex gap-3 items-center ">
              <div className="rounded-full p-3 flex justify-center items-center bg-muted">
                <IconComponent icon={transaction.icon} />
              </div>
              <div className="flex flex-col  w-full">
                <h2 className="font-semibold text-[1.1rem]">
                  {transaction?.name}
                </h2>
              </div>
            </div>

            <NumericFormat
              value={transaction?.amount || 0}
              thousandSeparator
              prefix="₦"
              displayType="text"
              className={`text-md tracking-tight ${
                transaction?.status ? "text-red-600" : "text-green-500"
              }`}
            />
          </div>
        </AccordionSummary>
        <AccordionDetails>
          <AnimatePresence>
            <motion.div
              className="w-full justify-between  flex gap-8 items-center"
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              exit={{ y: -20 }}
              transition={{ duration: 0.1, ease: "easeInOut" }}
            >
              <p>{transaction.category}</p>

              <CustomBtn
                startIcon="Trash"
                text="Delete"
                variant="destructive"
                onClick={() => deleteExpense(transaction.id)}
              />
            </motion.div>
          </AnimatePresence>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default ExpenseCard;
