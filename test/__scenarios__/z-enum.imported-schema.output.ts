import { z } from "zod/v4";
import { notZodEnum, zSortOrder } from "./z-enum.imported-schema.dependency.ts";

export const listOrder = z.object({
  order: zSortOrder
    .exclude([zSortOrder.enum.relevance])
    .default(zSortOrder.enum.desc),
});
zSortOrder.enum.asc;

console.log("should not change:", notZodEnum.Enum.asc);
