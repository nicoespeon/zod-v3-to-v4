import { z } from "zod/v4";

type Shape = { name: z.ZodString };
const ShapeHolder = { merge: (a: Shape, b: Shape): Shape => ({ ...a, ...b }) };
const nameShape = { name: z.string() };

// Zod's `.merge()` takes a single argument
export const merged = z.object(ShapeHolder.merge(nameShape, nameShape));

export const extended = z
  .object({ id: z.string() })
  .extend(z.object({ from: z.string() }).shape);
