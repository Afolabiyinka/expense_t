import React from "react";
import { useTransactionsHook } from "../../../modules/main/hooks/FinancesContext";
import Categorycard from "./components/categorycard";
import CustomBtn from "../../Website/Components/CustomBtn";
import IconComponent from "../../../components/Icon";

const Categories: React.FC = ({}) => {
  const { categories, deleteCategory } = useTransactionsHook();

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
          <CustomBtn text="Add a new Category" />
        </span>{" "}
      </div>
      <div className="w-full rounded-3xl  flex flex-col justify-center gap-6 cursor-pointer">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <Categorycard
              category={category}
              onClick={() => deleteCategory(category.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
