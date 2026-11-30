import { z } from "zod/v4";

export function narrowed(e: unknown) {
  if (e instanceof z.ZodError) return e.issues[0]?.message;
}

export function narrowedInBlock(e: unknown) {
  if (e instanceof z.ZodError) {
    console.error(e.issues);
  }
}

// Should not match
class CustomError extends Error {
  errors: string[] = [];
}

export function notZod(e: unknown) {
  if (e instanceof CustomError) return e.errors[0];
}

export function otherVariable(e: unknown, other: CustomError) {
  if (e instanceof z.ZodError) return other.errors[0];
}
