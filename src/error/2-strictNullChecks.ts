// strictNullChecks: stops you using a possibly null/undefined value without checking it. The most useful flag.
export {};

const users = [{ name: "Ali", email: "ali@example.com" }];
const user = users.find((u) => u.name === "Sara"); // Sara does not exist -> undefined

console.log(user.email);
