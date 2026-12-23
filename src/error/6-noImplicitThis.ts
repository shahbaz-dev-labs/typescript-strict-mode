// noImplicitThis: reports an error when the type of `this` is unknown.
export {};

const user = {
  name: "Ali",
  getGreeter() {
    return function () {
      return "Salam " + this.name; // this `this` is not user
    };
  },
};

const greet = user.getGreeter();
console.log(greet());

// FIX: use an arrow function instead of `function ()`: return () => "Salam " + this.name;
