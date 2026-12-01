import { z } from "zod/v4";

const validateArrow = (r: { a: string }, ctx: z.RefinementCtx) => {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return;
  }
};

export const arrowRule = z.object({ a: z.string() }).superRefine(validateArrow);

function validateDeclaration(r: { a: string }, ctx: z.RefinementCtx) {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return;
  }
  return;
}

export const declarationRule = z
  .object({ a: z.string() })
  .superRefine(validateDeclaration);

// Also used for its return value: stripping it would change behavior
const validateAndReport = (r: { a: string }, ctx: z.RefinementCtx) => {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return false;
  }
  return true;
};

export const reportedRule = z
  .object({ a: z.string() })
  .superRefine((value, ctx) => {
    validateAndReport(value, ctx);
  });

export function isValid(r: { a: string }, ctx: z.RefinementCtx) {
  return validateAndReport(r, ctx);
}

// Not a Zod schema
const notZod = { superRefine: (fn: (value: string) => boolean) => fn("") };
const validateNotZod = (value: string) => {
  return value !== "";
};
notZod.superRefine(validateNotZod);

// Async and used elsewhere: the wrapper must keep awaiting it
const validateAsync = async (r: { a: string }, ctx: z.RefinementCtx) => {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return false;
  }
  return true;
};

export const asyncRule = z
  .object({ a: z.string() })
  .superRefine(async (value, ctx) => {
    await validateAsync(value, ctx);
  });

export const isValidAsync = validateAsync;
