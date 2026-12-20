import React from "react";
import { useTransactionsHook } from "../../../features/finance/hooks/FinancesContext";
import Categorycard from "../../../features/categories/components/CategoryCard";
import CustomBtn from "../../marketing/components/CustomBtn";
import IconComponent from "../../../components/Icon";
import { useState } from "react";
import AddCategoryModal from "./AddCategoryModal";
import useToastMessage from "../../../lib/useToastMsg";
import type { categoriesProps } from "../../../features/finance/hooks/FinancesContext";
import { Loader2 } from "lucide-react";

const Categories: React.FC = ({}) => {
  const { categories, deleteCategory, isLoading, dataError } =
    useTransactionsHook();
  const [categoryDialog, setCategoryDialog] = useState<{
    category?: categoriesProps;
  } | null>(null);
  const { toastRequestError } = useToastMessage();

  const handleDelete = async (categoryId: string) => {
    try {
      await deleteCategory(categoryId);
    } catch (error) {
      toastRequestError(error, "Unable to delete category. Please try again.");
    }
  };

  return (
    <div className="flex flex-col p-3 md:p-16 items-center gap-10 w-full h-full">
      <div className="flex flex-col md:flex-row gap-3 w-full justify-between md:items-center">
        <span>
          <h1 className="font-heading text-2xl font-medium flex gap-2 items-center">
            <IconComponent icon="Tag" />
            Categories
          </h1>
          <p className="text-sm text-muted-foreground">
            You can add, delete and create a category here!
          </p>
        </span>
        <span>
          <CustomBtn
            text="Add a new Category"
            onClick={() => setCategoryDialog({})}
          />
        </span>{" "}
      </div>
      {dataError && (
        <p role="alert" className="w-full text-center text-red-600">
          {dataError}
        </p>
      )}
      <div className="w-full rounded-3xl  flex flex-col justify-center gap-6 cursor-pointer">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {isLoading ? (
            <p className="col-span-full flex items-center justify-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading categories…
            </p>
          ) : categories.length === 0 ? (
            <p className="col-span-full text-center">No categories yet.</p>
          ) : (
            categories.map((category) => (
              <Categorycard
                category={category}
                key={category.id}
                onEdit={() => setCategoryDialog({ category })}
                onDelete={() => handleDelete(category.id)}
              />
            ))
          )}
        </div>
      </div>
      <AddCategoryModal
        open={categoryDialog !== null}
        category={categoryDialog?.category}
        onClose={() => setCategoryDialog(null)}
      />
    </div>
  );
};

export default Categories;
