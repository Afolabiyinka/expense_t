import * as LucideIcon from "lucide-react";

export interface ExpenseType {
   id: number;
   name: string;
   status: boolean;
   amount: number | string;
   icon?: keyof typeof LucideIcon;
   category: string | undefined;
   desc?: string;
}

