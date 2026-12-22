export const makeItems = (count) =>
  Array.from({ length: count }, (_, index) => ({ id: index, name: `Item ${index}` }));
