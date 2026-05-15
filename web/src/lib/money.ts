import { Prisma } from "@prisma/client";

export function parseMoneyToDecimal(input: string) {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const normalized = trimmed.replaceAll(",", "");
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) return null;
  return new Prisma.Decimal(value.toFixed(2));
}

