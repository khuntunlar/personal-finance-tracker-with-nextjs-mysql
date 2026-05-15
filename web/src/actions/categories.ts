"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createCategory(formData: FormData) {
  const userId = await requireUserId();
  const name = String(formData.get("name") ?? "").trim();
  const color = String(formData.get("color") ?? "").trim();
  const icon = String(formData.get("icon") ?? "").trim();
  if (!name) redirect("/categories?error=Name%20is%20required");

  try {
    await prisma.category.create({
      data: {
        userId,
        name,
        color: color || null,
        icon: icon || null,
      },
    });
  } catch {
    redirect("/categories?error=Category%20already%20exists");
  }

  revalidatePath("/categories");
  revalidatePath("/transactions");
  redirect("/categories");
}

export async function deleteCategory(formData: FormData) {
  const userId = await requireUserId();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await prisma.category.deleteMany({ where: { id, userId } });
  revalidatePath("/categories");
  revalidatePath("/transactions");
}

async function requireUserId() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) redirect("/login");
  return userId;
}

export async function getUserCategories() {
  const userId = await requireUserId();
  return prisma.category.findMany({
    where: { userId },
    orderBy: { name: "asc" },
    select: { id: true, name: true, color: true, icon: true },
  });
}
