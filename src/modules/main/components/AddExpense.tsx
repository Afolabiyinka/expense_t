import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { useTransactionsHook } from "../hooks/FinancesContext";
import useToastMessage from "../../../libs/useToastMsg";
import { useState } from "react";
import { NumericFormat } from "react-number-format";
import IconComponent from "../../../components/Icon";
import CustomInput from "../../../components/CustomInput";
import CustomBtn from "../../../Pages/Website/Components/CustomBtn";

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
  const { toastError, toastSuccess } = useToastMessage();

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
      toastError(
        error instanceof Error ? error.message : "Unable to add transaction."
      );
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
      {open && (
        <div
          className="fixed inset-0 bg-background/80 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="w-full max-w-[440px] max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-muted shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
              <span className="text-lg font-medium text-left text-foreground">
                Add a new transaction
              </span>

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

              <div className="flex flex-col md:flex-row w-full justify-between md:items-center mt-4 gap-3 ">
                <CustomBtn
                  text="Cancel"
                  type="button"
                  onClick={handleClose}
                  variant="destructive"
                  startIcon="X"
                />

                <CustomBtn
                  text={
                    isSubmitting
                      ? "Saving…"
                      : isExpense
                        ? "Add expense"
                        : "Add income"
                  }
                  type="submit"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddExpense;
