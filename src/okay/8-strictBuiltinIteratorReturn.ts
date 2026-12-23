export {};

const names = new Set<string>();
const first = names.values().next().value;

console.log(first?.toUpperCase() ?? "no name");
