import { useState, type FormEvent } from "react";
import { Loader2, Plus } from "lucide-react";
import { useTransactionsHook } from "../../../../features/finance/hooks/FinancesContext";
import { NumericFormat } from "react-number-format";
import IconComponent from "../../../../components/Icon";
import useToastMessage from "../../../../lib/useToastMsg";
import Modal from "../../../../components/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddTransactionModal() {
  const {
    transactionAmount,
    setTransactionAmount,
    setTransactionName,
    transactionDesc,
    setTransactionDesc,
    addTransaction,
    transactionName,
    categories,
    selectedCat,
    setSelectedCat,
    isExpense,
    setIsExpense,
  } = useTransactionsHook();
  const { toastError, toastSuccess, toastRequestError } = useToastMessage();

  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setOpen(false);
    setTransactionName("");
    setTransactionAmount("");
    setTransactionDesc("");
    setSelectedCat(undefined);
    setIsExpense(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!transactionName.trim()) {
      toastError("Please add a title.");
      return;
    }
    if (!transactionAmount || transactionAmount === "0") {
      toastError("Add an amount.");
      return;
    }

    setIsSubmitting(true);
    try {
      await addTransaction();
      toastSuccess("Transaction added successfully 🎉");
      handleClose();
    } catch (error) {
      toastRequestError(error, "Unable to add transaction. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        size="icon-lg"
        className="fixed right-6 bottom-8 z-50 h-14 w-14 rounded-full shadow-lg md:right-10 md:h-16 md:w-16"
        aria-label="Add transaction"
        onClick={() => setOpen(true)}
      >
        <Plus size={28} />
      </Button>

      <Modal
        open={open}
        title="Add a new transaction"
        onClose={handleClose}
        isCloseDisabled={isSubmitting}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            required
            maxLength={120}
            placeholder="Title"
            value={transactionName}
            onChange={(event) => setTransactionName(event.target.value)}
            className="h-12 rounded-full px-4"
          />

          <NumericFormat
            prefix="₦"
            thousandSeparator
            allowNegative={false}
            value={transactionAmount}
            onValueChange={(values) =>
              setTransactionAmount(values.floatValue?.toString() || "")
            }
            placeholder="Amount"
            className="h-12 w-full rounded-full border border-input bg-transparent px-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />

          <Select
            value={isExpense ? "expense" : "income"}
            onValueChange={(value) => setIsExpense(value === "expense")}
          >
            <SelectTrigger className="h-12 w-full rounded-full px-4">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expense">Expense</SelectItem>
              <SelectItem value="income">Income</SelectItem>
            </SelectContent>
          </Select>

          <Textarea
            maxLength={2000}
            value={transactionDesc}
            onChange={(event) => setTransactionDesc(event.target.value)}
            placeholder="Description (optional)"
            className="min-h-24 rounded-2xl"
          />

          <div className="flex flex-col gap-2">
            <Label htmlFor="transaction-category">Category (optional)</Label>
            <Select
              value={selectedCat || "uncategorized"}
              onValueChange={(value) =>
                setSelectedCat(value === "uncategorized" ? undefined : value)
              }
            >
              <SelectTrigger
                id="transaction-category"
                className="h-12 w-full rounded-full px-4"
              >
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="uncategorized">Uncategorized</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    <span className="flex items-center gap-2">
                      {category.icon && (
                        <IconComponent icon={category.icon} className="size-5" />
                      )}
                      {category.title}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-auto flex-1 rounded-full py-3"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-auto flex-1 rounded-full py-3"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              <span className="flex items-center justify-center gap-2">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting
                  ? "Saving…"
                  : isExpense
                    ? "Add expense"
                    : "Add income"}
              </span>
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
