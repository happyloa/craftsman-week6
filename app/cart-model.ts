import { products, type ProductId } from "./catalog";
export type Cart = Partial<Record<ProductId, number>>;
export function readCart(raw: string | null): Cart {
  try {
    const data = JSON.parse(raw ?? "{}");
    return Object.fromEntries(
      Object.keys(products).flatMap((id) => {
        const quantity = data?.[id];
        return Number.isSafeInteger(quantity) && quantity > 0
          ? [[id, Math.min(quantity, 99)]]
          : [];
      }),
    );
  } catch {
    return {};
  }
}

export function updateQuantity(
  cart: Cart,
  id: ProductId,
  quantity: number,
): Cart {
  const result = { ...cart };
  if (quantity <= 0) delete result[id];
  else result[id] = Math.min(quantity, 99);
  return result;
}

export function cartTotals(items: Cart) {
  const entries = Object.entries(items) as [ProductId, number][];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce(
    (sum, [id, quantity]) => sum + products[id].price * quantity,
    0,
  );
  const shipping = count ? 80 : 0;
  return { entries, count, subtotal, shipping, total: subtotal + shipping };
}
