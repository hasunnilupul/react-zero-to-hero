import { Button, Card } from '@shop/ui';
import { formatPrice } from '@/shared/formatPrice.ts';

type Product = { id: string; name: string; price: number };

const PRODUCTS: Product[] = [
  { id: 'mug', name: 'Mug', price: 12 },
  { id: 'cap', name: 'Cap', price: 18 },
];

export function ProductList({ onSelect }: { onSelect: (product: Product) => void }) {
  return (
    <Card title="Products">
      {PRODUCTS.map((product) => (
        <p key={product.id}>
          {product.name}, {formatPrice(product.price)}{' '}
          <Button variant="primary" onClick={() => onSelect(product)}>Add {product.name}</Button>
        </p>
      ))}
    </Card>
  );
}
