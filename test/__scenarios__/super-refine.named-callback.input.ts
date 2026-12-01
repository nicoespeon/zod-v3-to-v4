import { z } from "zod";

const validateArrow = (r: { a: string }, ctx: z.RefinementCtx) => {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return false;
  }
};

export const arrowRule = z.object({ a: z.string() }).superRefine(validateArrow);

function validateDeclaration(r: { a: string }, ctx: z.RefinementCtx) {
  if (r.a === "") {
    ctx.addIssue({ code: "custom", message: "empty" });
    return false;
  }
  return true;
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
  .superRefine(validateAndReport);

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
  .superRefine(validateAsync);

export const isValidAsync = validateAsync;
