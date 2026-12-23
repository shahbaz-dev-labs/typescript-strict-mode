// useUnknownInCatchVariables: makes `err` in catch unknown instead of any, because anything can be thrown.
export {};

try {
  throw "server down"; // just a string, not an Error object
} catch (err) {
  console.log(err.message.toUpperCase()); // a string has no .message
}

// FIX: const msg = err instanceof Error ? err.message : String(err);
