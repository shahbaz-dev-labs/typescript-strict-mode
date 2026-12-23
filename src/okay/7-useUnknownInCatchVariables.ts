export {};

try {
  throw "server down";
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.log(msg.toUpperCase());
}
