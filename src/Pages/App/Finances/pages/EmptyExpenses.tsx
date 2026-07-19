import { Wallet } from "lucide-react";
import React from "react";
import AddExpense from "../Components/AddExpense";

const EmptyExpenses = () => {
  return (
    <div className="w-full rounded-3xl h-full bg-muted/20">
      <span className="flex flex-col gap-3 justify-center items-center text-center h-full">
        <Wallet size={50} className="" />
        <p className="text-lg">Add a new expense to get started</p>
        <AddExpense />
      </span>
    </div>
  );
};

export default EmptyExpenses;
