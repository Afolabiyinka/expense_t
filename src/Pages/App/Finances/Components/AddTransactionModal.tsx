import React, { useState } from "react";
import {
  DialogTitle,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import { Loader2, Wallet, Plus } from "lucide-react";

import { useTransactionsHook } from "../../../../modules/main/hooks/FinancesContext";
import { NumericFormat } from "react-number-format";
import { motion, AnimatePresence } from "framer-motion";
import IconComponent from "../../../../components/Icon";
import useToastMessage from "../../../../libs/useToastMsg";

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
      toastError(
        error instanceof Error ? error.message : "Unable to add transaction."
      );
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

      {/* Modal with AnimatePresence for smooth exit */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
          >
            <motion.div
              className="bg-white rounded-3xl p-1 w-full max-w-md md:max-w-lg"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <DialogTitle
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontWeight: 500,
                  borderRadius: 5,
                }}
              >
                <Wallet size={22} /> Add a New Transaction
              </DialogTitle>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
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

                <div className="flex justify-between mt-4 gap-3">
                  <button
                    type="button"
                    className="bg-red-600 hover:bg-red-700 text-white p-3 px-8 rounded-3xl transition-colors flex-1"
                    onClick={handleClose}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="bg-green-700 hover:bg-green-800 text-white p-3 px-8 rounded-3xl transition-colors flex-1"
                  >
                    <span className="flex items-center justify-center gap-2">
                      {isSubmitting && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      )}
                      {isSubmitting
                        ? "Saving…"
                        : isExpense
                          ? "Add Expense"
                          : "Add Income"}
                    </span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
