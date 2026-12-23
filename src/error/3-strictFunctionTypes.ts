// strictFunctionTypes: stops you assigning a function that handles fewer types than required.
export {};

type Handler = (value: string | number) => void;

const handler: Handler = (value: string) => console.log(value.toUpperCase());

handler(42); // Handler allows a number, but the actual function does not
