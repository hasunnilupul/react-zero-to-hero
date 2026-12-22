export type CartLine = { id: string; name: string; price: number; quantity: number };

type Item = Omit<CartLine, 'quantity'>;

export function addLine(lines: CartLine[], item: Item): CartLine[] {
  const exists = lines.some((line) => line.id === item.id);
  if (!exists) return [...lines, { ...item, quantity: 1 }];
  return lines.map((line) =>
    line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export const totalOf = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
