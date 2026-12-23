// strictBuiltinIteratorReturn: a finished Map/Set/Array iterator gives undefined, not any.
export {};

const names = new Set<string>(); // empty
const first = names.values().next().value;

console.log(first.toUpperCase());

// FIX: console.log(first?.toUpperCase() ?? "no name");
