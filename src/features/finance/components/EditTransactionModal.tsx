import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { NumericFormat } from "react-number-format";
import {
  useTransactionsHook,
  type transactionsProps,
} from "../hooks/FinancesContext";
import useToastMessage from "../../../lib/useToastMsg";
import Modal from "../../../components/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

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
  const { toastError, toastSuccess, toastRequestError } = useToastMessage();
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
      toastRequestError(
        error,
        "Unable to update transaction. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Edit transaction"
      onClose={onClose}
      isCloseDisabled={isSaving}
      maxWidth="lg"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <Input
          required
          maxLength={120}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Title"
          className="h-12 rounded-full px-4"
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
          className="h-12 w-full rounded-full border border-input bg-transparent px-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <Select
          value={categoryId || "uncategorized"}
          onValueChange={(value) =>
            setCategoryId(value === "uncategorized" ? "" : value)
          }
        >
          <SelectTrigger className="h-12 w-full rounded-full px-4">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="uncategorized">Uncategorized</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Textarea
          maxLength={2000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description (optional)"
          className="min-h-24 rounded-2xl"
        />
        <div className="flex gap-2" role="group" aria-label="Transaction type">
          <Button
            type="button"
            variant={isExpense ? "destructive" : "outline"}
            className="h-auto flex-1 rounded-full py-3"
            aria-pressed={isExpense}
            onClick={() => setIsExpense(true)}
          >
            Expense
          </Button>
          <Button
            type="button"
            variant={!isExpense ? "secondary" : "outline"}
            className="h-auto flex-1 rounded-full py-3"
            aria-pressed={!isExpense}
            onClick={() => setIsExpense(false)}
          >
            Income
          </Button>
        </div>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="h-auto flex-1 rounded-full py-3"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="h-auto flex-1 rounded-full py-3"
            disabled={isSaving}
            aria-busy={isSaving}
          >
            <span className="flex items-center justify-center gap-2">
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSaving ? "Saving…" : "Save changes"}
            </span>
          </Button>
        </div>
      </form>
    </Modal>
  );
}
