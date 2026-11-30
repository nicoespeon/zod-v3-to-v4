import * as z from "zod";

export const schema = z.string().min(5, { message: "Too short" });

export const email = z.string().email();

// Should not match
console.log({ message: "Not a Zod schema" });
