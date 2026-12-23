// strictPropertyInitialization: reports class properties that are never given a value.
export {};

class Cart {
  items: string[];

  add(item: string) {
    this.items.push(item); // items is still undefined here
  }
}

new Cart().add("Chai");
