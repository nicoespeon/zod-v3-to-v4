import * as z from "zod/v4";

export const schema = z.string().min(5, {
  error: "Too short",
});

export const email = z.email();

// Should not match
console.log({ message: "Not a Zod schema" });
