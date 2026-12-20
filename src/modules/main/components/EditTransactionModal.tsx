import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { NumericFormat } from "react-number-format";
import { useTransactionsHook, type transactionsProps } from "../hooks/FinancesContext";
import useToastMessage from "../../../libs/useToastMsg";

interface EditTransactionModalProps {
  transaction: transactionsProps;
  open: boolean;
  onClose: () => void;
}

export default function EditTransactionModal({
  transaction,
  open,
  onClose,
}: EditTransactionModalProps) {
  const { categories, updateTransaction } = useTransactionsHook();
  const { toastError, toastSuccess } = useToastMessage();
  const [name, setName] = useState(transaction.name);
  const [amount, setAmount] = useState(String(transaction.amount));
  const [categoryId, setCategoryId] = useState(transaction.categoryId ?? "");
  const [isExpense, setIsExpense] = useState(transaction.status);
  const [description, setDescription] = useState(transaction.desc ?? "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(transaction.name);
    setAmount(String(transaction.amount));
    setCategoryId(transaction.categoryId ?? "");
    setIsExpense(transaction.status);
    setDescription(transaction.desc ?? "");
  }, [open, transaction]);

  if (!open) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!name.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toastError("Enter a title and an amount greater than zero.");
      return;
    }

    setIsSaving(true);
    try {
      await updateTransaction(transaction.id, {
        name,
        amount: parsedAmount,
        categoryId: categoryId || null,
        isExpense,
        description,
      });
      toastSuccess("Transaction updated successfully.");
      onClose();
    } catch (error) {
      toastError(
        error instanceof Error ? error.message : "Unable to update transaction."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-lg flex-col gap-4 rounded-3xl bg-background p-6"
      >
        <h2 className="text-xl font-medium">Edit transaction</h2>
        <input
          required
          maxLength={120}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Title"
          className="rounded-full border p-4 focus:outline-none focus:ring-1 focus:ring-m-gray"
        />
        <NumericFormat
          prefix="₦"
          thousandSeparator
          allowNegative={false}
          value={amount}
          onValueChange={(values) =>
            setAmount(values.floatValue?.toString() ?? "")
          }
          placeholder="Amount"
          className="rounded-full border p-4 focus:outline-none focus:ring-1 focus:ring-m-gray"
        />
        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
          className="rounded-full border p-4 focus:outline-none focus:ring-1 focus:ring-m-gray"
        >
          <option value="">Uncategorized</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
        <textarea
          maxLength={2000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description (optional)"
          className="min-h-24 rounded-2xl border p-4 focus:outline-none focus:ring-1 focus:ring-m-gray"
        />
        <div className="flex gap-2" role="group" aria-label="Transaction type">
          <button
            type="button"
            aria-pressed={isExpense}
            onClick={() => setIsExpense(true)}
            className={`flex-1 rounded-full border p-3 ${isExpense ? "bg-red-100 text-red-700" : ""}`}
          >
            Expense
          </button>
          <button
            type="button"
            aria-pressed={!isExpense}
            onClick={() => setIsExpense(false)}
            className={`flex-1 rounded-full border p-3 ${!isExpense ? "bg-green-100 text-green-700" : ""}`}
          >
            Income
          </button>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="flex-1 rounded-full bg-muted p-3"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-full bg-primary p-3 text-background disabled:opacity-50"
            disabled={isSaving}
            aria-busy={isSaving}
          >
            <span className="flex items-center justify-center gap-2">
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSaving ? "Saving…" : "Save changes"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
