import { useState } from "react";
import CustomBtn from "../../../marketing/components/CustomBtn";
import AddExpense from "../../../../features/finance/components/AddExpense";
import ExpenseCard from "../../../../features/finance/components/ExpenseCard";
import { useTransactionsHook } from "../../../../features/finance/hooks/FinancesContext";
import { motion } from "framer-motion";
import useToastMessage from "../../../../lib/useToastMsg";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AllExpense = () => {
  const { transactions, categories, searchResults, deleteExpense } =
    useTransactionsHook();
  const { toastRequestError } = useToastMessage();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | "expense" | "income">(
    "all"
  );
  const [categoryFilter, setCategoryFilter] = useState("all");

  const displayList = searchResults.filter((transaction) => {
    const matchesType =
      typeFilter === "all" ||
      (typeFilter === "expense" ? transaction.status : !transaction.status);
    const matchesCategory =
      categoryFilter === "all" ||
      (categoryFilter === "uncategorized"
        ? transaction.categoryId === null
        : transaction.categoryId === categoryFilter);

    return matchesType && matchesCategory;
  });
  const hasActiveFilters =
    typeFilter !== "all" || categoryFilter !== "all";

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
          <CustomBtn
            type="button"
            startIcon="Filter"
            text={isFilterOpen ? "Hide filters" : "Filter"}
            variant="outline"
            ariaExpanded={isFilterOpen}
            ariaControls={
              isFilterOpen ? "transaction-filters" : undefined
            }
            onClick={() => setIsFilterOpen((open) => !open)}
          />
          <AddExpense />
        </div>
      </div>
      {isFilterOpen && (
        <div
          id="transaction-filters"
          className="grid gap-3 rounded-2xl border border-border bg-background p-4 sm:grid-cols-2"
        >
          <label className="flex flex-col gap-2 text-sm">
            Transaction type
            <Select
              value={typeFilter}
              onValueChange={(value) => {
                if (
                  value === "all" ||
                  value === "expense" ||
                  value === "income"
                ) {
                  setTypeFilter(value);
                }
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-full px-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="expense">Expenses</SelectItem>
                <SelectItem value="income">Income</SelectItem>
              </SelectContent>
            </Select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Category
            <Select
              value={categoryFilter}
              onValueChange={setCategoryFilter}
            >
              <SelectTrigger className="h-10 w-full rounded-full px-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                <SelectItem value="uncategorized">Uncategorized</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="link"
              className="h-auto justify-self-start p-0"
              onClick={() => {
                setTypeFilter("all");
                setCategoryFilter("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}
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
                        toastRequestError(
                          error,
                          "Unable to delete transaction. Please try again."
                        );
                      }
                    }}
                  />
                ))
              ) : (
                <p className="text-center text-gray-500 italic">
                  No transactions match your search or filters.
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
