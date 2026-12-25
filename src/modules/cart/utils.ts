import type {Cart, CartItem, Checkout} from "./types";

import {parseCurrency} from "~/currency/utils";

export function getCartItemPrice(item: CartItem): number {
  const selectedOptions = item.options
    ? Object.values(item.options)
        .map((option) => option?.[0])
        .filter(Boolean)
    : [];

  const hasSelectedPricedOption = selectedOptions.some(
    (option) => typeof option?.price === "number" && option.price > 0,
  );

  const optionsPrice = selectedOptions.reduce(
    (price, option) => price + (Number(option?.price) || 0),
    0,
  );

  const unitPrice = hasSelectedPricedOption ? optionsPrice : Number(item.price) || 0;

  return unitPrice * item.quantity;
}

export function getCartTotal(cart: Cart): number {
  return Array.from(cart.values()).reduce((total, item) => total + getCartItemPrice(item), 0);
}

export function getCartItemOptionsSummary(options: CartItem["options"]): string {
  return Object.entries(options!)
    .reduce<string[]>(
      (_options, [category, option]) => _options.concat(`${category}: ${option[0].title}`),
      [],
    )
    .join(", ");
}

export function getCartMessage(cart: Cart, checkout: Checkout): string {
  const items = Array.from(cart.values())
    .map(
      (item) =>
        `* ${item.title}${item.quantity > 1 ? ` (X${String(item.quantity)})` : ``}${
          item.options && Object.keys(item.options).length > 0
            ? ` [${getCartItemOptionsSummary(item.options)}]`
            : ``
        } - ${parseCurrency(getCartItemPrice(item))}`,
    )
    .join("\n");
  const fields = Array.from(checkout.entries())
    .map(([key, value]) => `* ${key}: ${value}`)
    .join("\n");
  const total = `Total: ${parseCurrency(getCartTotal(cart))}`;

  return [items, fields, total].filter(Boolean).join("\n\n");
}