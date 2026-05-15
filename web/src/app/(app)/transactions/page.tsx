import Link from "next/link";

import { getUserCategories } from "@/actions/categories";
import { deleteTransaction, getTransactionsPage } from "@/actions/transactions";

function toNumber(value: unknown, fallback: number) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.floor(n);
}

function fmtMoney(value: unknown) {
  const n = typeof value === "object" && value !== null && "toString" in value ? Number(String(value)) : Number(value);
  if (!Number.isFinite(n)) return "$0.00";
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

function fmtDate(date: Date) {
  return new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "2-digit" }).format(date);
}

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const page = toNumber(sp.page, 1);
  const pageSize = Math.min(50, toNumber(sp.pageSize, 10));

  const q = typeof sp.q === "string" ? sp.q : "";
  const type = sp.type === "INCOME" || sp.type === "EXPENSE" ? sp.type : undefined;
  const categoryId = typeof sp.categoryId === "string" ? sp.categoryId : undefined;
  const from = typeof sp.from === "string" ? sp.from : undefined;
  const to = typeof sp.to === "string" ? sp.to : undefined;

  const [categories, pageData] = await Promise.all([
    getUserCategories(),
    getTransactionsPage({ page, pageSize, filters: { q, type, categoryId, from, to } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(pageData.total / pageSize));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
          <p className="text-sm text-gray-600">
            {pageData.total} total
          </p>
        </div>
        <Link
          className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white"
          href="/transactions/new"
        >
          New transaction
        </Link>
      </div>

      <form className="rounded-2xl border bg-white p-4 shadow-sm" action="/transactions" method="get">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
          <input type="hidden" name="pageSize" value={String(pageSize)} />
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-gray-700">Search</label>
            <input
              name="q"
              defaultValue={q}
              placeholder="Title, description, category…"
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Type</label>
            <select
              name="type"
              defaultValue={type ?? ""}
              className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            >
              <option value="">All</option>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-gray-700">Category</label>
            <select
              name="categoryId"
              defaultValue={categoryId ?? ""}
              className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            >
              <option value="">All</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">From</label>
            <input
              name="from"
              type="date"
              defaultValue={from ?? ""}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">To</label>
            <input
              name="to"
              type="date"
              defaultValue={to ?? ""}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            />
          </div>
          <div className="sm:col-span-6 flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white"
            >
              Apply filters
            </button>
            <Link
              href="/transactions"
              className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Reset
            </Link>
          </div>
        </div>
      </form>

      {categories.length === 0 ? (
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-700">
            Create at least one category before adding transactions.
          </p>
          <Link className="mt-3 inline-block rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50" href="/categories">
            Go to categories
          </Link>
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 text-right font-medium">Amount</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {pageData.items.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-center text-gray-600" colSpan={6}>
                    No transactions found.
                  </td>
                </tr>
              ) : (
                pageData.items.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3">{fmtDate(t.transactionDate)}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{t.title}</div>
                      {t.description ? (
                        <div className="text-xs text-gray-600 line-clamp-1">
                          {t.description}
                        </div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">{t.category.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          t.type === "INCOME"
                            ? "rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700"
                            : "rounded-full bg-rose-50 px-2 py-1 text-xs font-medium text-rose-700"
                        }
                      >
                        {t.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {fmtMoney(t.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                          href={`/transactions/${t.id}/edit`}
                        >
                          Edit
                        </Link>
                        <form action={deleteTransaction}>
                          <input type="hidden" name="id" value={t.id} />
                          <button
                            type="submit"
                            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-2 border-t px-4 py-3 text-sm">
          <div className="text-gray-600">
            Page {page} of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <Link
              aria-disabled={!hasPrev}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${hasPrev ? "hover:bg-gray-50" : "pointer-events-none opacity-50"}`}
              href={{
                pathname: "/transactions",
                query: { ...sp, page: String(Math.max(1, page - 1)) },
              }}
            >
              Prev
            </Link>
            <Link
              aria-disabled={!hasNext}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${hasNext ? "hover:bg-gray-50" : "pointer-events-none opacity-50"}`}
              href={{
                pathname: "/transactions",
                query: { ...sp, page: String(Math.min(totalPages, page + 1)) },
              }}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
