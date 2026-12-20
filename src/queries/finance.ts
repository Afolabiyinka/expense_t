import { getSupabaseClient } from "../lib/supabase";
import type { Database } from "../types/database.types";

type CategoryInsert = Database["public"]["Tables"]["categories"]["Insert"];
type CategoryUpdate = Database["public"]["Tables"]["categories"]["Update"];
type TransactionInsert = Database["public"]["Tables"]["transactions"]["Insert"];
type TransactionUpdate = Database["public"]["Tables"]["transactions"]["Update"];

export async function fetchCategories(userId: string) {
  const { data, error } = await getSupabaseClient()
    .from("categories")
    .select("*")
    .eq("user_id", userId)
    .order("name");

  if (error) throw error;
  return data;
}

export async function fetchTransactions(userId: string) {
  const pageSize = 1000;
  const transactions: Database["public"]["Tables"]["transactions"]["Row"][] =
    [];

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await getSupabaseClient()
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + pageSize - 1);

    if (error) throw error;
    transactions.push(...data);
    if (data.length < pageSize) return transactions;
  }
}

export async function createTransaction(transaction: TransactionInsert) {
  const { error } = await getSupabaseClient()
    .from("transactions")
    .insert(transaction);
  if (error) throw error;
}

export async function updateTransaction(
  transactionId: string,
  changes: TransactionUpdate
) {
  const { error } = await getSupabaseClient()
    .from("transactions")
    .update(changes)
    .eq("id", transactionId);
  if (error) throw error;
}

export async function removeTransaction(transactionId: string) {
  const { error } = await getSupabaseClient()
    .from("transactions")
    .delete()
    .eq("id", transactionId);
  if (error) throw error;
}

export async function createCategory(category: CategoryInsert) {
  const { error } = await getSupabaseClient().from("categories").insert(category);
  if (error) throw error;
}

export async function updateCategory(
  categoryId: string,
  changes: CategoryUpdate
) {
  const { error } = await getSupabaseClient()
    .from("categories")
    .update(changes)
    .eq("id", categoryId);
  if (error) throw error;
}

export async function removeCategory(categoryId: string) {
  const { error } = await getSupabaseClient()
    .from("categories")
    .delete()
    .eq("id", categoryId);
  if (error) throw error;
}
