import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import {
  useTransactionsHook,
  type categoriesProps,
} from "../../../modules/main/hooks/FinancesContext";
import useToastMessage from "../../../libs/useToastMsg";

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
  const { toastError, toastSuccess } = useToastMessage();
  const [title, setTitle] = useState(category?.title ?? "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (open) setTitle(category?.title ?? "");
  }, [category, open]);

  if (!open) return null;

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
      toastError(
        error instanceof Error ? error.message : "Unable to add category."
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
        className="flex w-full max-w-md flex-col gap-4 rounded-3xl bg-background p-6"
      >
        <h2 className="text-xl font-medium">
          {category ? "Edit category" : "Add a new category"}
        </h2>
        <input
          autoFocus
          required
          maxLength={80}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Category name"
          className="rounded-full border p-4 focus:outline-none focus:ring-1 focus:ring-m-gray"
        />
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
            disabled={isSaving}
            aria-busy={isSaving}
            className="flex-1 rounded-full bg-primary p-3 text-background disabled:opacity-50"
          >
            <span className="flex items-center justify-center gap-2">
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSaving
                ? "Saving…"
                : category
                  ? "Save changes"
                  : "Add category"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}