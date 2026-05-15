import Link from "next/link";

import { getUserCategories } from "@/actions/categories";
import { createTransaction } from "@/actions/transactions";
import { TransactionForm } from "@/components/transactions/TransactionForm";

export default async function NewTransactionPage() {
  const categories = await getUserCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">New transaction</h1>
          <p className="text-sm text-gray-600">Add an income or expense.</p>
        </div>
        <Link
          href="/transactions"
          className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Back
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-700">
            You need at least one category before creating a transaction.
          </p>
          <Link
            href="/categories"
            className="mt-3 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white"
          >
            Create category
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <TransactionForm
            categories={categories}
            submitLabel="Create transaction"
            action={createTransaction}
            initial={{
              type: "EXPENSE",
              transactionDate: new Date().toISOString().slice(0, 10),
              categoryId: categories[0]?.id,
            }}
          />
        </div>
      )}
    </div>
  );
}

