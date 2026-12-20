import { Loader2 } from "lucide-react";
import ExpenseOverview from "./layouts/ExpenseOverview";
import AllExpense from "./layouts/AllExpense";
import { useTransactionsHook } from "../../../features/finance/hooks/FinancesContext";
import EmptyExpenses from "./pages/EmptyExpenses";

const Finances = () => {
  const { transactions, isLoading, dataError } = useTransactionsHook();
  return (
    <div className=" w-full h-full rounded-lg flex flex-col justify-center gap-3 items-start p-1 relative">
      {dataError ? (
        <p role="alert" className="w-full text-center text-red-600">
          {dataError}
        </p>
      ) : isLoading ? (
        <p className="flex w-full items-center justify-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading your finances…
        </p>
      ) : transactions.length === 0 ? (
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
