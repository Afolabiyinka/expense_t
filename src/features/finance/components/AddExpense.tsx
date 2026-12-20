import { useTransactionsHook } from "../hooks/FinancesContext";
import useToastMessage from "../../../lib/useToastMsg";
import { useState } from "react";
import { NumericFormat } from "react-number-format";
import { Loader2 } from "lucide-react";
import IconComponent from "../../../components/Icon";
import CustomInput from "../../../components/CustomInput";
import CustomBtn from "../../../pages/marketing/components/CustomBtn";
import Modal from "../../../components/Modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const AddExpense = () => {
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

  const handleClickOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setTransactionName("");
    setTransactionAmount("");
    setTransactionDesc("");
    setSelectedCat(undefined);
    setIsExpense(true);
  };

  const handleCatChange = (value: string) => {
    setSelectedCat(value === "uncategorized" ? undefined : value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!transactionName.trim()) {
      toastError("Please add a title");
      return;
    }
    if (!transactionAmount || transactionAmount === "0") {
      toastError("Add an amount");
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
    <div>
      <CustomBtn
        startIcon="Plus"
        text="Add expense"
        type="button"
        onClick={handleClickOpen}
      />
      <Modal
        open={open}
        title="Add a new transaction"
        onClose={handleClose}
        isCloseDisabled={isSubmitting}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <CustomInput
            startIcon="User"
            placeholder="Title"
            value={transactionName}
            onChange={(e) => setTransactionName(e)}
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
            className="border border-border  p-3.5 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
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

          <div className="flex flex-col justify-start text-left">
            <label
              htmlFor="cat-select"
              className="text-sm ml-3 mb-2 text-muted-foreground"
            >
              Category (optional)
            </label>
            <Select
              value={selectedCat || "uncategorized"}
              onValueChange={handleCatChange}
            >
              <SelectTrigger id="cat-select" className="h-12 w-full rounded-full px-4">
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
    </div>
  );
};

export default AddExpense;
