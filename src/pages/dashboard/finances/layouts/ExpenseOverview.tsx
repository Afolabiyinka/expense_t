import MoneyCard from "../../../../features/finance/components/MoneyCard";
import { useTransactionsHook } from "../../../../features/finance/hooks/FinancesContext";
import { motion } from "framer-motion";

const ExpenseOverview = () => {
  const { totalExpenses, totalIncome } = useTransactionsHook();
  return (
    <motion.div
      initial={{ y: -50 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-3 w-full p-2 lg:p-3 justify-start items-start rounded-3xl"
    >
      <div className="flex flex-col gap-2 w-full">
        <span className="flex flex-col md:flex-row gap-3 p-2 justify-start md:justify-start items-start">
          <MoneyCard income={true} amount={totalIncome} />
          <MoneyCard income={false} amount={totalExpenses} />
        </span>
      </div>
    </motion.div>
  );
};

export default ExpenseOverview;
