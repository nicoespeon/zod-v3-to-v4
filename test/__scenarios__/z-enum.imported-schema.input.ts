import { z } from "zod";
import { notZodEnum, zSortOrder } from "./z-enum.imported-schema.dependency.ts";

export const listOrder = z.object({
  order: zSortOrder
    .exclude([zSortOrder.Enum.relevance])
    .default(zSortOrder.Enum.desc),
});
zSortOrder.Values.asc;

console.log("should not change:", notZodEnum.Enum.asc);
