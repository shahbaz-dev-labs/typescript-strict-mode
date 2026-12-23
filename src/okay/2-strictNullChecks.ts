export {};

const users = [{ name: "Ali", email: "ali@example.com" }];
const user = users.find((u) => u.name === "Sara");

console.log(user?.email ?? "user not found");
