import { useShallow } from 'zustand/react/shallow';
import CartView from '../CartView.jsx';
import { cartCount } from '../products.js';
import { useCartStore } from './cartStore.js';

function Badge() {
  // Re-renders only when this number changes.
  const count = useCartStore((state) => cartCount(state.items));
  return <strong>{count} in cart</strong>;
}

export default function ZustandCart() {
  const { items, status, error } = useCartStore(
    useShallow((state) => ({ items: state.items, status: state.status, error: state.error })),
  );
  const add = useCartStore((state) => state.add);
  const remove = useCartStore((state) => state.remove);
  const checkout = useCartStore((state) => state.checkout);

  return (
    <section aria-label="Zustand">
      <h2>Zustand</h2>
      <Badge />
      <CartView {...{ items, status, error }} onAdd={add} onRemove={remove} onCheckout={checkout} />
    </section>
  );
}
