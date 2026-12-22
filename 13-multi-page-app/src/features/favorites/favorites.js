export const isIdList = (value) => Array.isArray(value) && value.every(Number.isInteger);

export const toggleId = (ids, id) =>
  ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id];
