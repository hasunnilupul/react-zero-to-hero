export const PRODUCTS = [
  { id: 'mug', name: 'Mug', price: 12 },
  { id: 'tee', name: 'T-shirt', price: 25 },
  { id: 'cap', name: 'Cap', price: 18 },
];

export const priceOf = (id) => PRODUCTS.find((product) => product.id === id)?.price ?? 0;

// Derived data: computed from the cart, never stored in it.
export const cartCount = (items) => Object.values(items).reduce((sum, qty) => sum + qty, 0);
export const cartTotal = (items) =>
  Object.entries(items).reduce((sum, [id, qty]) => sum + priceOf(id) * qty, 0);
