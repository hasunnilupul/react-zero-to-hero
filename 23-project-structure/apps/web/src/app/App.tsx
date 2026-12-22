import { useState } from 'react';
import { addLine, CartSummary, type CartLine } from '@/features/cart';
import { ProductList } from '@/features/products';

// The app layer connects features. They never import each other.
export function App() {
  const [lines, setLines] = useState<CartLine[]>([]);

  return (
    <main>
      <h1>Shop</h1>
      <ProductList onSelect={(product) => setLines(addLine(lines, product))} />
      <CartSummary lines={lines} />
    </main>
  );
}
