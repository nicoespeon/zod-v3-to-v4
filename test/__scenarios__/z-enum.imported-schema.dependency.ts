import { z as zod } from "zod";

export const zSortOrder = zod.enum(["asc", "desc", "relevance"]);

export const notZodEnum = { Enum: { asc: "asc" } };
