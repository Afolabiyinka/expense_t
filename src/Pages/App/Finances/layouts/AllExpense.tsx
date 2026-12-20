import { Filter } from "lucide-react";
import CustomBtn from "../../../Website/Components/CustomBtn";
import AddExpense from "../../../../modules/main/components/AddExpense";
import ExpenseCard from "../../../../modules/main/components/ExpenseCard";
import { useTransactionsHook } from "../../../../modules/main/hooks/FinancesContext";
import { motion } from "framer-motion";
import useToastMessage from "../../../../libs/useToastMsg";

const AllExpense = () => {
  const { transactions, searchQuery, setSearchQuery, searchResults, deleteExpense } =
    useTransactionsHook();
  const { toastError } = useToastMessage();

  // Decide whether to show search results or all transactions
  const displayList =
    searchQuery.trim().length > 0 ? searchResults : transactions;

  return (
    <motion.div
      initial={{ y: 50 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeIn" }}
      className="flex flex-col md:w-full w-full  h-full  gap-3  p-3 overflow-y-scroll"
    >
      <div className="flex justify-between md:items-center p-2 flex-col md:flex-row gap-2">
        <h1 className="text-xl font-semibold">Your Expenses</h1>
        <div className="flex gap-2 md:items-center flex-col md:flex-row">
          <span>
            <CustomBtn startIcon="Filter" text="Filter" variant="outline" />
          </span>
          <AddExpense />
        </div>
      </div>
      <div>
        {transactions && transactions.length > 0 && (
          <div className={`w-full flex flex-col justify-center items-center `}>
            <div className="flex flex-col gap-3 w-full">
              {displayList.length > 0 ? (
                displayList.map((transaction) => (
                  <ExpenseCard
                    transaction={transaction}
                    key={transaction.id}
                    onDelete={async () => {
                      try {
                        await deleteExpense(transaction.id);
                      } catch (error) {
                        toastError(
                          error instanceof Error
                            ? error.message
                            : "Unable to delete transaction."
                        );
                      }
                    }}
                  />
                ))
              ) : (
                <p className="text-center text-gray-500 italic">
                  No transactions match your search
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AllExpense;
