export {};

type Handler = (value: string | number) => void;

const handler: Handler = (value) => console.log(String(value).toUpperCase());

handler(42);
