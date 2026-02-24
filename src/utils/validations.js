export const isDuplicate = (arr, name) =>
  arr.some((item) => item.name.toLowerCase() === name.toLowerCase());