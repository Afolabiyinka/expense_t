import { create } from "zustand";
import { ExpenseType } from "../types/expense.types";


interface ExpenseStore {
   expenses: ExpenseType[],
   setExpenses: (expenses: ExpenseType[]) => void
}

function getStoredExpenses() {
   const storedTransactions = localStorage.getItem("transactions");

   return storedTransactions ? (JSON.parse(storedTransactions) as ExpenseType[]) : []
}
export const useExpenses = create<ExpenseStore>((set) => ({
   expenses: [],
   setExpenses: (expenses) => set({ expenses: expenses })
}))