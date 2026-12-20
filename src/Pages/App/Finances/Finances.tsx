import ExpenseOverview from "./layouts/ExpenseOverview";
import AllExpense from "./layouts/AllExpense";
import { useTransactionsHook } from "../../../modules/main/hooks/FinancesContext";
import EmptyExpenses from "./pages/EmptyExpenses";

const Finances = () => {
  const { transactions } = useTransactionsHook();
  return (
    <div className=" w-full h-full rounded-lg flex flex-col justify-center gap-3 items-start p-1 relative">
      {transactions.length === 0 ? (
        <EmptyExpenses />
      ) : (
        <div className="h-full w-full">
          <ExpenseOverview />
          <AllExpense />
        </div>
      )}
    </div>
  );
};

export default Finances;
