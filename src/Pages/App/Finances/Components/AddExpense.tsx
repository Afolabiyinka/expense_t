import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { useTransactionsHook } from "../Hooks/FinancesContext";
import useToastMessage from "../../../../libs/useToastMsg";
import { useState } from "react";
import { NumericFormat } from "react-number-format";
import IconComponent from "../../../../components/Icon";
import CustomInput from "../../../../components/CustomInput";
import CustomBtn from "../../../Website/Components/CustomBtn";
const AddExpense = () => {
  const {
    transactionAmount,
    setTransactionAmount,
    setTransactionName,
    addTransaction,
    transactionName,
    categories,
    selectedCat,
    setSelectedCat,
  } = useTransactionsHook();
  const { toastError, toastSuccess } = useToastMessage();

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setTransactionName("");
    setTransactionAmount("");
    setSelectedCat("");
  };

  const handleCatChange = (e: SelectChangeEvent<string>) => {
    setSelectedCat(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!transactionName.trim()) {
      toastError("Pls Add a title");
      return;
    }
    if (!transactionAmount || transactionAmount === "0") {
      toastError("Add an amount");
      return;
    }
    if (!selectedCat) {
      toastError("Please select a category");
      return;
    }

    addTransaction();
    toastSuccess("Transaction added successfully 🎉");

    handleClose();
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
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="w-full max-w-[500px] h-[250px] sm:h-[350px] md:h-[450px] lg:h-[400px] rounded-2xl  overflow-hidden bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
              <span className="text-xl text-left text-muted-foreground">
                Add a new expense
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
                className="border p-3.5 rounded-full  text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
              />

              <div className="flex flex-col justify-start text-left">
                <label id="cat-label" className="text-sm ml-3 mb-2">
                  What type of expense
                </label>
                <Select
                  id="cat-label"
                  value={selectedCat}
                  className=""
                  onChange={handleCatChange}
                  fullWidth
                  sx={{
                    borderRadius: "50px",
                  }}
                >
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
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

              <div className="flex justify-between items-center mt-4 gap-3">
                <CustomBtn
                  text="Cancel"
                  type="button"
                  onClick={handleClose}
                  variant="destructive"
                  startIcon="X"
                />

                <CustomBtn text="Add Expense" type="submit" />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddExpense;
