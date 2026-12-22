import { Provider, useDispatch, useSelector } from 'react-redux';
import CartView from '../CartView.jsx';
import { cartCount } from '../products.js';
import { added, checkout, removed } from './cartSlice.js';
import { store } from './store.js';

function Badge() {
  const count = useSelector((state) => cartCount(state.cart.items));
  return <strong>{count} in cart</strong>;
}

function Cart() {
  const { items, status, error } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <CartView
      {...{ items, status, error }}
      onAdd={(id) => dispatch(added(id))}
      onRemove={(id) => dispatch(removed(id))}
      onCheckout={() => dispatch(checkout())}
    />
  );
}

export default function ReduxCart() {
  return (
    <Provider store={store}>
      <section aria-label="Redux Toolkit">
        <h2>Redux Toolkit</h2>
        <Badge />
        <Cart />
      </section>
    </Provider>
  );
}
