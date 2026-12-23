export {};

const user = {
  name: "Ali",
  getGreeter() {
    return () => "Salam " + this.name;
  },
};

const greet = user.getGreeter();
console.log(greet());
