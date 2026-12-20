import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { useTransactionsHook } from "../hooks/FinancesContext";
import useToastMessage from "../../../lib/useToastMsg";
import { useState } from "react";
import { NumericFormat } from "react-number-format";
import { Loader2 } from "lucide-react";
import IconComponent from "../../../components/Icon";
import CustomInput from "../../../components/CustomInput";
import CustomBtn from "../../../pages/marketing/components/CustomBtn";
import Modal from "../../../components/Modal";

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
    setSelectedCat("");
    setIsExpense(true);
  };

  const handleCatChange = (e: SelectChangeEvent<string>) => {
    setSelectedCat(e.target.value);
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

          <select
            value={isExpense ? "expense" : "income"}
            onChange={(event) =>
              setIsExpense(event.target.value === "expense")
            }
            className="rounded-full border border-border p-3.5 text-sm"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <textarea
            maxLength={2000}
            value={transactionDesc}
            onChange={(event) => setTransactionDesc(event.target.value)}
            placeholder="Description (optional)"
            className="min-h-24 rounded-2xl border border-border p-3.5 text-sm"
          />

          <div className="flex flex-col justify-start text-left">
            <label
              htmlFor="cat-select"
              className="text-sm ml-3 mb-2 text-muted-foreground"
            >
              Category (optional)
            </label>
            <Select
              id="cat-select"
              value={selectedCat ?? ""}
              onChange={handleCatChange}
              fullWidth
              sx={{
                borderRadius: "50px",
              }}
            >
              <MenuItem value="">Uncategorized</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  <div className="flex gap-2 items-center">
                    {category.icon && (
                      <span className="w-5 h-5">
                        <IconComponent icon={category.icon} />
                      </span>
                    )}
                    <span>{category.title}</span>
                  </div>
                </MenuItem>
              ))}
            </Select>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              className="flex-1 rounded-full bg-muted p-3 disabled:opacity-50"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="flex-1 rounded-full bg-primary p-3 text-background disabled:opacity-50"
            >
              <span className="flex items-center justify-center gap-2">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting
                  ? "Saving…"
                  : isExpense
                    ? "Add expense"
                    : "Add income"}
              </span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AddExpense;
