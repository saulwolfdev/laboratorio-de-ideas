export function getStock(product: string) {
  const inventory: Record<string, number> = {
    brahma: 24, heineken: 12
  };
  return { product, stock: inventory[product.toLowerCase()] ?? null };
}
