import { z } from "zod";

class Tag {
  static async merge(ctx: string, input: { from: string }) {
    return `${ctx}:${input.from}`;
  }
}

const db = { strict: () => db, passthrough: () => db, _def: "def" };
const Kinds = { nativeEnum: "kind", ZodIssueCode: { custom: "custom" } };

const procedure = {
  input<T>(schema: z.ZodType<T>) {
    return {
      mutation<R>(fn: (opts: { input: T; ctx: string }) => R) {
        return fn;
      },
    };
  },
};

// Callbacks of a non-Zod chain that takes a Zod schema are not Zod code
export const mergeTag = procedure
  .input(z.object({ from: z.string() }))
  .mutation(async ({ input, ctx }) => {
    db.strict();
    db.passthrough();
    console.log(db._def, Kinds.nativeEnum, Kinds.ZodIssueCode.custom);
    return await Tag.merge(ctx, input);
  });

// Zod code inside those callbacks is still migrated
export const nested = procedure
  .input(z.object({ from: z.string() }))
  .mutation(() => z.object({ id: z.string() }).strict());
