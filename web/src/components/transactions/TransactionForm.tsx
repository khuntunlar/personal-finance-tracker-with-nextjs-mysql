"use client";

import { useActionState } from "react";

type Category = { id: string; name: string };

type Props = {
  categories: Category[];
  submitLabel: string;
  action: (formData: FormData) => Promise<{ ok: false; error: string } | void>;
  initial?: {
    id?: string;
    title?: string;
    description?: string | null;
    amount?: string;
    type?: "INCOME" | "EXPENSE";
    transactionDate?: string;
    categoryId?: string;
  };
};

export function TransactionForm({
  categories,
  submitLabel,
  action,
  initial,
}: Props) {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      const res = await action(formData);
      if (res && "ok" in res && res.ok === false) return { error: res.error };
      return null;
    },
    null,
  );

  return (
    <form action={formAction} className="space-y-4">
      {initial?.id ? <input type="hidden" name="id" value={initial.id} /> : null}

      {state?.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 space-y-1">
          <label className="text-sm font-medium">Title</label>
          <input
            name="title"
            defaultValue={initial?.title ?? ""}
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Amount</label>
          <input
            name="amount"
            inputMode="decimal"
            placeholder="e.g. 12.50"
            defaultValue={initial?.amount ?? ""}
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Type</label>
          <select
            name="type"
            defaultValue={initial?.type ?? "EXPENSE"}
            className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Date</label>
          <input
            name="transactionDate"
            type="date"
            defaultValue={initial?.transactionDate ?? ""}
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Category</label>
          <select
            name="categoryId"
            defaultValue={initial?.categoryId ?? ""}
            className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          >
            <option value="" disabled>
              Select…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 space-y-1">
          <label className="text-sm font-medium">Description (optional)</label>
          <textarea
            name="description"
            defaultValue={initial?.description ?? ""}
            className="min-h-24 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-70"
      >
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

