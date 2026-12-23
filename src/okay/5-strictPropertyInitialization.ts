export {};

class Cart {
  items: string[] = [];

  add(item: string) {
    this.items.push(item);
  }
}

const cart = new Cart();
cart.add("Chai");
console.log(cart.items);
