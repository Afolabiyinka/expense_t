import React, {
  useCallback,
  useContext,
  createContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import * as LucideIcon from "lucide-react";
import { useUser } from "../../user/hooks/UserContext";
import {
  createCategory as insertCategory,
  createTransaction as insertTransaction,
  fetchCategories,
  fetchTransactions,
  removeCategory,
  removeTransaction,
  updateCategory as saveCategory,
  updateTransaction as saveTransaction,
} from "../../../queries/finance";
import useToastMessage from "../../../lib/useToastMsg";

interface FinanceProviderProps {
  children: React.ReactNode;
}

export interface transactionsProps {
  id: string;
  name: string;
  status: boolean;
  amount: number;
  icon?: keyof typeof LucideIcon;
  category: string;
  categoryId: string | null;
  desc?: string;
}

export interface categoriesProps {
  id: string;
  title: string;
  icon?: keyof typeof LucideIcon;
}

type Transactions = transactionsProps[];
type Categories = categoriesProps[];

function getIcon(name: string | null | undefined) {
  if (name && name in LucideIcon) {
    return name as keyof typeof LucideIcon;
  }
  return undefined;
}

interface FinanceContextType {
  transactions: Transactions;
  categories: Categories;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  totalIncome: number;
  totalExpenses: number;
  isLoading: boolean;
  dataError: string;
  addTransaction: () => Promise<void>;
  updateTransaction: (
    transactionId: string,
    changes: {
      name: string;
      amount: number;
      categoryId: string | null;
      isExpense: boolean;
      description: string;
    }
  ) => Promise<void>;
  deleteExpense: (transactionId: string) => Promise<void>;
  addCategory: (title: string) => Promise<void>;
  updateCategory: (categoryId: string, title: string) => Promise<void>;
  deleteCategory: (categoryId: string) => Promise<void>;
  searchResults: Transactions;
  transactionName: string;
  setTransactionName: Dispatch<SetStateAction<string>>;
  transactionAmount: string | undefined;
  setTransactionAmount: Dispatch<SetStateAction<string | undefined>>;
  transactionDesc: string;
  setTransactionDesc: Dispatch<SetStateAction<string>>;
  isExpense: boolean;
  setIsExpense: Dispatch<SetStateAction<boolean>>;
  selectedCat: string | undefined;
  setSelectedCat: Dispatch<SetStateAction<string | undefined>>;
}

const FinanceContext = createContext<FinanceContextType | null>(null);

export const useTransactionsHook = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useTransactionsHook must be used within a FinanceProvider");
  }
  return context;
};

export const FinanceProvider = ({ children }: FinanceProviderProps) => {
  const { session } = useUser();
  const { toastRequestError } = useToastMessage();
  const userId = session?.user.id;
  const [transactions, setTransactions] = useState<Transactions>([]);
  const [categories, setCategories] = useState<Categories>([]);
  const [transactionName, setTransactionName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [transactionAmount, setTransactionAmount] = useState<string>();
  const [transactionDesc, setTransactionDesc] = useState("");
  const [isExpense, setIsExpense] = useState(true);
  const [selectedCat, setSelectedCat] = useState<string>();
  const [isLoading, setIsLoading] = useState(true);
  const [dataError, setDataError] = useState("");

  const loadFinance = useCallback(async () => {
    if (!userId) {
      setTransactions([]);
      setCategories([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setDataError("");
    try {
      const categoryRows = await fetchCategories(userId);
      const transactionRows = await fetchTransactions(userId);
      setCategories(
        categoryRows.map((category) => ({
          id: category.id,
          title: category.name,
          icon: getIcon(category.icon),
        }))
      );
      setTransactions(
        transactionRows.map((transaction) => {
          const category = categoryRows.find(
            (item) => item.id === transaction.category_id
          );
          return {
            id: transaction.id,
            name: transaction.name,
            amount: Number(transaction.amount),
            status: transaction.is_expense,
            category: category?.name ?? "Uncategorized",
            categoryId: transaction.category_id,
            icon: getIcon(category?.icon),
            desc: transaction.description,
          };
        })
      );
    } catch (error) {
      setDataError("Your finances couldn't be loaded. Please try again.");
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    void loadFinance().catch((error: unknown) =>
      toastRequestError(error, "Unable to load your finances. Please try again.")
    );
  }, [loadFinance, toastRequestError]);

  const addTransaction = async () => {
    if (!userId) throw new Error("You must be signed in to add a transaction.");

    await insertTransaction({
      user_id: userId,
      category_id: selectedCat || null,
      name: transactionName.trim(),
      amount: Number(transactionAmount),
      is_expense: isExpense,
      description: transactionDesc.trim(),
    });
    setTransactionName("");
    setTransactionAmount("");
    setTransactionDesc("");
    setSelectedCat(undefined);
    await loadFinance();
  };

  const deleteExpense = async (transactionId: string) => {
    await removeTransaction(transactionId);
    await loadFinance();
  };

  const updateTransaction = async (
    transactionId: string,
    changes: {
      name: string;
      amount: number;
      categoryId: string | null;
      isExpense: boolean;
      description: string;
    }
  ) => {
    await saveTransaction(transactionId, {
      name: changes.name.trim(),
      amount: changes.amount,
      category_id: changes.categoryId,
      is_expense: changes.isExpense,
      description: changes.description.trim(),
    });
    await loadFinance();
  };

  const addCategory = async (title: string) => {
    if (!userId) throw new Error("You must be signed in to add a category.");
    await insertCategory({ user_id: userId, name: title.trim(), icon: "Tag" });
    await loadFinance();
  };

  const updateCategory = async (categoryId: string, title: string) => {
    await saveCategory(categoryId, { name: title.trim() });
    await loadFinance();
  };

  const deleteCategory = async (categoryId: string) => {
    await removeCategory(categoryId);
    await loadFinance();
  };

  const totalIncome = useMemo(
    () =>
      transactions.reduce(
        (total, transaction) =>
          total + (transaction.status ? 0 : transaction.amount),
        0
      ),
    [transactions]
  );
  const totalExpenses = useMemo(
    () =>
      transactions.reduce(
        (total, transaction) =>
          total + (transaction.status ? transaction.amount : 0),
        0
      ),
    [transactions]
  );
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return transactions;

    return transactions.filter((transaction) =>
      [
        transaction.name,
        transaction.category,
        transaction.desc ?? "",
        String(transaction.amount),
        transaction.amount.toLocaleString(),
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [searchQuery, transactions]);

  const value: FinanceContextType = {
    transactions,
    categories,
    searchQuery,
    setSearchQuery,
    totalIncome,
    totalExpenses,
    isLoading,
    dataError,
    addTransaction,
    updateTransaction,
    deleteExpense,
    addCategory,
    updateCategory,
    deleteCategory,
    searchResults,
    transactionName,
    setTransactionName,
    transactionAmount,
    setTransactionAmount,
    transactionDesc,
    setTransactionDesc,
    isExpense,
    setIsExpense,
    selectedCat,
    setSelectedCat,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
};
