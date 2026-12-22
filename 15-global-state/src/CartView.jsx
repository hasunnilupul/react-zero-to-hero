import { cartTotal, PRODUCTS } from './products.js';

// Presentational: it does not know which library is behind it.
export default function CartView({ items, status, error, onAdd, onRemove, onCheckout }) {
  const names = Object.keys(items);

  return (
    <>
      {PRODUCTS.map((product) => (
        <button key={product.id} type="button" onClick={() => onAdd(product.id)}>
          Add {product.name} (${product.price})
        </button>
      ))}
      <ul>
        {names.map((id) => (
          <li key={id}>
            {id} × {items[id]}{' '}
            <button type="button" aria-label={`Remove ${id}`} onClick={() => onRemove(id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>Total: ${cartTotal(items)}</p>
      <button
        type="button"
        disabled={names.length === 0 || status === 'pending'}
        onClick={onCheckout}
      >
        {status === 'pending' ? 'Ordering…' : 'Check out'}
      </button>
      {status === 'done' && <p role="status">Order placed.</p>}
      {status === 'error' && <p role="alert">{error}</p>}
    </>
  );
}
