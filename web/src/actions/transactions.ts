"use server";

import { Prisma, TransactionType } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { parseDateInputToUTC } from "@/lib/dates";
import { parseMoneyToDecimal } from "@/lib/money";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional(),
  amount: z.string().min(1),
  type: z.enum(["INCOME", "EXPENSE"]),
  transactionDate: z.string().min(1),
  categoryId: z.string().min(1),
});

const updateSchema = createSchema.extend({
  id: z.string().min(1),
});

async function requireUserId() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) redirect("/login");
  return userId;
}

export async function createTransaction(formData: FormData) {
  const userId = await requireUserId();

  const parsed = createSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? undefined,
    amount: formData.get("amount"),
    type: formData.get("type"),
    transactionDate: formData.get("transactionDate"),
    categoryId: formData.get("categoryId"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid form input" } as const;

  const amount = parseMoneyToDecimal(parsed.data.amount);
  const transactionDate = parseDateInputToUTC(parsed.data.transactionDate);
  if (!amount) return { ok: false, error: "Amount must be a positive number" } as const;
  if (!transactionDate) return { ok: false, error: "Invalid date" } as const;

  const category = await prisma.category.findFirst({
    where: { id: parsed.data.categoryId, userId },
    select: { id: true },
  });
  if (!category) return { ok: false, error: "Invalid category" } as const;

  await prisma.transaction.create({
    data: {
      userId,
      categoryId: category.id,
      title: parsed.data.title,
      description: parsed.data.description?.trim() ? parsed.data.description.trim() : null,
      amount,
      type: parsed.data.type as TransactionType,
      transactionDate,
    },
  });

  revalidatePath("/transactions");
  redirect("/transactions");
}

export async function updateTransaction(formData: FormData) {
  const userId = await requireUserId();

  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    title: formData.get("title"),
    description: formData.get("description") ?? undefined,
    amount: formData.get("amount"),
    type: formData.get("type"),
    transactionDate: formData.get("transactionDate"),
    categoryId: formData.get("categoryId"),
  });

  if (!parsed.success) return { ok: false, error: "Invalid form input" } as const;

  const amount = parseMoneyToDecimal(parsed.data.amount);
  const transactionDate = parseDateInputToUTC(parsed.data.transactionDate);
  if (!amount) return { ok: false, error: "Amount must be a positive number" } as const;
  if (!transactionDate) return { ok: false, error: "Invalid date" } as const;

  const tx = await prisma.transaction.findFirst({
    where: { id: parsed.data.id, userId },
    select: { id: true },
  });
  if (!tx) return { ok: false, error: "Transaction not found" } as const;

  const category = await prisma.category.findFirst({
    where: { id: parsed.data.categoryId, userId },
    select: { id: true },
  });
  if (!category) return { ok: false, error: "Invalid category" } as const;

  await prisma.transaction.update({
    where: { id: tx.id },
    data: {
      categoryId: category.id,
      title: parsed.data.title,
      description: parsed.data.description?.trim() ? parsed.data.description.trim() : null,
      amount,
      type: parsed.data.type as TransactionType,
      transactionDate,
    },
  });

  revalidatePath("/transactions");
  redirect("/transactions");
}

export async function deleteTransaction(formData: FormData) {
  const userId = await requireUserId();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await prisma.transaction.deleteMany({ where: { id, userId } });
  revalidatePath("/transactions");
}

export type TransactionFilters = {
  q?: string;
  type?: TransactionType;
  categoryId?: string;
  from?: string;
  to?: string;
};

export async function getTransactionsPage(args: {
  page: number;
  pageSize: number;
  filters: TransactionFilters;
}) {
  const userId = await requireUserId();
  const { page, pageSize, filters } = args;

  const where: Prisma.TransactionWhereInput = { userId };
  const and: Prisma.TransactionWhereInput[] = [];

  if (filters.type) and.push({ type: filters.type });
  if (filters.categoryId) and.push({ categoryId: filters.categoryId });
  if (filters.q?.trim()) {
    const q = filters.q.trim();
    and.push({
      OR: [
        { title: { contains: q } },
        { description: { contains: q } },
        { category: { name: { contains: q } } },
      ],
    });
  }

  const fromDate = filters.from ? parseDateInputToUTC(filters.from) : null;
  const toDate = filters.to ? parseDateInputToUTC(filters.to) : null;
  if (fromDate && toDate) and.push({ transactionDate: { gte: fromDate, lte: toDate } });
  else if (fromDate) and.push({ transactionDate: { gte: fromDate } });
  else if (toDate) and.push({ transactionDate: { lte: toDate } });

  if (and.length) where.AND = and;

  const skip = (page - 1) * pageSize;

  const [items, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      orderBy: { transactionDate: "desc" },
      skip,
      take: pageSize,
      select: {
        id: true,
        title: true,
        description: true,
        amount: true,
        type: true,
        transactionDate: true,
        category: { select: { id: true, name: true, color: true } },
      },
    }),
    prisma.transaction.count({ where }),
  ]);

  return { items, total } as const;
}

export async function getTransactionForEdit(id: string) {
  const userId = await requireUserId();
  return prisma.transaction.findFirst({
    where: { id, userId },
    select: {
      id: true,
      title: true,
      description: true,
      amount: true,
      type: true,
      transactionDate: true,
      categoryId: true,
    },
  });
}
