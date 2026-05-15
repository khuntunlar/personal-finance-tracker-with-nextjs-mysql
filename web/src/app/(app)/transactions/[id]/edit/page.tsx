import Link from "next/link";
import { notFound } from "next/navigation";

import { getUserCategories } from "@/actions/categories";
import { getTransactionForEdit, updateTransaction } from "@/actions/transactions";
import { TransactionForm } from "@/components/transactions/TransactionForm";

export default async function EditTransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [categories, tx] = await Promise.all([
    getUserCategories(),
    getTransactionForEdit(id),
  ]);

  if (!tx) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Edit transaction</h1>
          <p className="text-sm text-gray-600">Update details and save.</p>
        </div>
        <Link
          href="/transactions"
          className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Back
        </Link>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <TransactionForm
          categories={categories}
          submitLabel="Save changes"
          action={updateTransaction}
          initial={{
            id: tx.id,
            title: tx.title,
            description: tx.description,
            amount: String(tx.amount),
            type: tx.type,
            transactionDate: new Date(tx.transactionDate).toISOString().slice(0, 10),
            categoryId: tx.categoryId,
          }}
        />
      </div>
    </div>
  );
}

