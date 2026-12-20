import { Wallet } from "lucide-react";
import React from "react";
import AddExpense from "../../../../features/finance/components/AddExpense";

const EmptyExpenses = () => {
  return (
    <div className="w-full h-full rounded-3xl border border-dashed border-border bg-muted/20 flex flex-col gap-3 items-center justify-center text-center p-8">
      <Wallet size={40} className="text-muted-foreground stroke-[1.5px]" />
      <p className="text-lg font-medium text-foreground">
        Nothing here yet — that's okay
      </p>
      <p className="text-sm text-muted-foreground max-w-xs -mt-1">
        Add your first expense whenever you're ready.
      </p>
      <div className="mt-2">
        <AddExpense />
      </div>
    </div>
  );
};

export default EmptyExpenses;
