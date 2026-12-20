import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import {
  useTransactionsHook,
  type categoriesProps,
} from "../../../features/finance/hooks/FinancesContext";
import useToastMessage from "../../../lib/useToastMsg";
import Modal from "../../../components/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AddCategoryModalProps {
  open: boolean;
  category?: categoriesProps;
  onClose: () => void;
}

export default function AddCategoryModal({
  open,
  category,
  onClose,
}: AddCategoryModalProps) {
  const { addCategory, updateCategory } = useTransactionsHook();
  const { toastError, toastSuccess, toastRequestError } = useToastMessage();
  const [title, setTitle] = useState(category?.title ?? "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (open) setTitle(category?.title ?? "");
  }, [category, open]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const categoryName = title.trim();
    if (!categoryName) {
      toastError("Enter a category name.");
      return;
    }

    setIsSaving(true);
    try {
      if (category) {
        await updateCategory(category.id, categoryName);
        toastSuccess("Category updated successfully.");
      } else {
        await addCategory(categoryName);
        toastSuccess("Category added successfully.");
      }
      setTitle("");
      onClose();
    } catch (error) {
      toastRequestError(
        error,
        category
          ? "Unable to update category. Please try again."
          : "Unable to add category. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      title={category ? "Edit category" : "Add a new category"}
      onClose={onClose}
      isCloseDisabled={isSaving}
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <Input
          autoFocus
          required
          maxLength={80}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Category name"
          className="h-12 rounded-full px-4"
        />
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
            disabled={isSaving}
            aria-busy={isSaving}
            className="h-auto flex-1 rounded-full py-3"
          >
            <span className="flex items-center justify-center gap-2">
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSaving
                ? "Saving…"
                : category
                  ? "Save changes"
                  : "Add category"}
            </span>
          </Button>
        </div>
      </form>
    </Modal>
  );
}