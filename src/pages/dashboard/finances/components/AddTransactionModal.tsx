import React, { useState } from "react";
import {
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import { Loader2, Plus } from "lucide-react";

import { useTransactionsHook } from "../../../../features/finance/hooks/FinancesContext";
import { NumericFormat } from "react-number-format";
import { motion } from "framer-motion";
import IconComponent from "../../../../components/Icon";
import useToastMessage from "../../../../lib/useToastMsg";
import Modal from "../../../../components/Modal";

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
      toastError("Pls Add a title");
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
      <motion.button
        onClick={handleClickOpen}
        className="fixed bottom-8 right-6 md:right-10 z-50 bg-m-accent hover:bg-m-accent/90 text-white rounded-full h-14 w-14 md:h-16 md:w-16 flex justify-center items-center cursor-pointer shadow-lg transition-colors"
        whileHover={{ y: -10 }}
        whileTap={{ scale: 0.95 }}
      >
        <Plus size={28} />
      </motion.button>

      <Modal
        open={open}
        title="Add a new transaction"
        onClose={handleClose}
        isCloseDisabled={isSubmitting}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-4 rounded-ful  focus:outline-none focus:ring-1 focus:ring-m-gray transition-all"
            placeholder="Title"
            value={transactionName}
            onChange={(e) => setTransactionName(e.target.value)}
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
            className="border p-4 rounded-full  focus:outline-none focus:ring-1 focus:ring-m-gray transition-all"
          />

          <select
            value={isExpense ? "expense" : "income"}
            onChange={(event) =>
              setIsExpense(event.target.value === "expense")
            }
            className="rounded-full border p-4"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <textarea
            maxLength={2000}
            value={transactionDesc}
            onChange={(event) => setTransactionDesc(event.target.value)}
            placeholder="Description (optional)"
            className="min-h-24 rounded-2xl border p-4"
          />

          <div>
            <InputLabel id="cat-label" className="mb-2">
              Category (optional)
            </InputLabel>
            <Select
              labelId="cat-label"
              id="cat-select"
              value={selectedCat || ""}
              onChange={handleCatChange}
              fullWidth
              sx={{
                borderRadius: "50px",
              }}
            >
              <MenuItem value="">Uncategorized</MenuItem>
              {categories.map((category) => (
                <MenuItem
                  key={category.id}
                  value={category.id}
                  className="p-2"
                  sx={{
                    display: "flex",
                  }}
                >
                  <div className="flex gap-2">
                    {category.icon && (
                      <span className="w-6 h-6">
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
                    ? "Add Expense"
                    : "Add Income"}
              </span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
