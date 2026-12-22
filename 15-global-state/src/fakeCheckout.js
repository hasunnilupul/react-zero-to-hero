// Stands in for a real API call. Fails when the cart holds more than 5 items.
export async function fakeCheckout(count) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (count > 5) throw new Error('We can only ship 5 items at a time.');
  return { orderId: 'A-1001' };
}
