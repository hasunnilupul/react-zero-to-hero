import { Card } from '@shop/ui';
import { formatPrice } from '@/shared/formatPrice.ts';
import { type CartLine, totalOf } from './cart.ts';

export function CartSummary({ lines }: { lines: CartLine[] }) {
  return (
    <Card title="Cart">
      <ul>
        {lines.map((line) => (
          <li key={line.id}>{line.name} × {line.quantity}</li>
        ))}
      </ul>
      <p>Total: {formatPrice(totalOf(lines))}</p>
    </Card>
  );
}
