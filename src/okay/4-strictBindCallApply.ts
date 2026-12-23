export {};

function formatPrice(price: number) {
  return price.toFixed(2);
}

console.log(formatPrice.call(undefined, 99));
