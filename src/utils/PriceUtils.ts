import type { Sale } from "@/types/Item";

// Mirrors the backend's money math (plus-backend src/utils/money.rs)

export type Price = number | null | undefined;

export function toCents(basePrice: number): number {
    return Math.round(basePrice * 100);
}

export function effectiveCents(basePrice: number, sale: Sale | null | undefined): number {
    return toCents(sale?.price ?? basePrice);
}

export function formatUsd(cents: number): string {
    return `$${(cents / 100).toFixed(2)}`;
}

/** For item prices only: totals and discounts keep showing $0.00. */
export function formatItemPrice(basePrice: number, sale: Sale | null | undefined): string {
    const cents = effectiveCents(basePrice, sale);
    return cents === 0 ? "FREE" : formatUsd(cents);
}
