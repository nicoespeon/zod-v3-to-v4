import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import * as prettier from "prettier";
import { Project } from "ts-morph";
import { describe, expect, it } from "vitest";
import { migrateAstroSource } from "../src/astro-migration.ts";
import { migrateZodV3ToV4 } from "../src/migrate.ts";
import { migrateVueSource } from "../src/vue-migration.ts";

describe("Zod v3 to v4", () => {
  // https://zod.dev/v4/changelog?id=error-customization
  describe("Error customization", () => {
    it("replaces deprecated `message` key with `error`", async () => {
      await runScenario("error-customization.deprecate-message");
    });

    it("leaves `message` alone in variables that only reference a schema", async () => {
      await runScenario(
        "error-customization.deprecate-message.non-zod-variables",
      );
    });

    it("replaces `invalid_type_error` and `required_error` with `error` function", async () => {
      await runScenario("error-customization.drop-outdated-error-keys");
    });

    it("replaces `errorMap` with `error` function", async () => {
      await runScenario("error-customization.drop-error-map");
    });
  });

  // https://zod.dev/v4/changelog?id=zoderror
  describe("ZodError", () => {
    it("replaces deprecated `.format()` with `z.treeifyError()`", async () => {
      await runScenario("zod-error.use-treeify-error");
    });

    it("replaces deprecated `.flatten()` and `.formErrors` with `z.flattenError()`", async () => {
      await runScenario("zod-error.use-flatten-error");
    });

    it("replaces deprecated `.addIssue()` and `.addIssues()` with direct pushes to `.issues`", async () => {
      await runScenario("zod-error.push-to-issues");
    });

    it("replaces deprecated `.errors` with `.issues` after `instanceof` narrowing", async () => {
      await runScenario("zod-error.instanceof-narrowing");
    });

    it("replaces deprecated `ZodIssueError` with literal strings", async () => {
      await runScenario("zod-error.zod-issue-code");
    });

    it("replaces deprecated `setErrorMap` and `ZodErrorMap`", async () => {
      await runScenario("zod-error.error-map");
    });
  });

  describe(".refine()", () => {
    it("converts function-form error params to plain object", async () => {
      await runScenario("refine.function-to-object");
    });
  });

  describe(".superRefine()", () => {
    it("strips return values from superRefine callbacks", async () => {
      await runScenario("super-refine.strip-return-value");
    });

    it("strips return values from superRefine callbacks passed by name", async () => {
      await runScenario("super-refine.named-callback");
    });
  });

  // https://zod.dev/v4/changelog?id=znumber
  describe("z.number()", () => {
    it("replaces deprecated `z.number().safe()` and `z.number().int() with `z.int()`", async () => {
      await runScenario("z-number");
    });
  });

  // https://zod.dev/v4/changelog?id=zstring
  describe("z.string()", () => {
    it("replaces deprecated `z.string().*()` with top-level APIs", async () => {
      await runScenario("z-string");
    });

    it("replaces deprecated `z.string().*()` with `z.iso.*()`", async () => {
      await runScenario("z-string.iso");
    });

    it("replaces dropped `z.string().ip()` with `z.union([z.ipv4(), z.ipv6()])`", async () => {
      await runScenario("z-string.convert-ip");
    });

    it("replaces dropped `z.string().cidr()` with `z.union([z.cidrv4(), z.cidrv6()])`", async () => {
      await runScenario("z-string.convert-cidr");
    });

    it("keeps normalization before validation when converting to top-level APIs", async () => {
      await runScenario("z-string.normalization-order");
    });
  });

  // https://zod.dev/v4/changelog?id=default-updates
  describe("z.default()", () => {
    it("replaces `z.default()` with `z.prefault()` when the chain has transform operations", async () => {
      await runScenario("z-default");
    });
  });

  // https://zod.dev/v4/changelog?id=zobject
  describe("z.object()", () => {
    it("replaces deprecated `z.object().strict()` with `z.strictObject()`", async () => {
      await runScenario("z-object.convert-strict");
    });

    it("replaces deprecated `z.object().passthrough()` with `z.looseObject()`", async () => {
      await runScenario("z-object.convert-passthrough");
    });

    it("replaces deprecated `z.strip()` and `z.nonstrict()` with `z.object()`", async () => {
      await runScenario("z-object.convert-strip");
    });

    it("replaces deprecated `.merge()` with `.extend()`", async () => {
      await runScenario("z-object.convert-merge");
    });

    it("leaves non-Zod `.merge()` calls alone", async () => {
      await runScenario("z-object.convert-merge.non-zod");
    });

    it("supports nested `z.object()`", async () => {
      await runScenario("z-object.nested");
    });
  });

  // https://zod.dev/v4/changelog?id=znativeenum-deprecated
  describe("z.nativeEnum()", () => {
    it("replaces deprecated `z.nativeEnum()` with `z.enum()`", async () => {
      await runScenario("z-enum");
    });

    it("renames `.Enum` and `.Values` on an enum schema imported from another file", async () => {
      await runScenario("z-enum.imported-schema", [
        "z-enum.imported-schema.dependency",
      ]);
    });
  });

  // https://zod.dev/v4/changelog?id=zarray
  describe("z.array()", () => {
    it("replaces `z.nonEmpty()` with `z.tuple()` to preserve behavior", async () => {
      await runScenario("z-array.convert-nonempty");
    });
  });

  // https://zod.dev/v4/changelog?id=zfunction
  describe("z.function()", () => {
    it("replaces `z.args()` and `z.returns()` with `z.function()` parameters", async () => {
      await runScenario("z-function");
    });

    it("preserves chained methods like `.nullish()` after transformation", async () => {
      await runScenario("z-function.chained-methods");
    });
  });

  // https://zod.dev/v4/changelog?id=zrecord
  describe("z.record()", () => {
    it("replaces dropped single-argument `z.record()` with a double-arguments version", async () => {
      await runScenario("z-record.double-arguments");
    });

    it("preserves partial types when `z.enum()` is used as the key", async () => {
      await runScenario("z-record.partial-type");
    });
  });

  describe("Zod types", () => {
    it("removes deleted types", async () => {
      await runScenario("zod-types.deleted");
    });

    it("removes deleted types without importing them if prefixed", async () => {
      await runScenario("zod-types.deleted-prefixed");
    });

    it("replaces `ZodType<Output, Def, Input>` generics with `ZodType<Output, Input>`", async () => {
      await runScenario("zod-types.generic-params");
    });
  });

  describe("Zod class static .create() calls", () => {
    it("replaces `z.Zod*.create()` with `z.*()` public API equivalents", async () => {
      await runScenario("zod-class.static-create");
    });
  });

  it("replaces `z.ostring()`, `z.onumber()`, `z.oboolean()` with `.optional()` equivalents", async () => {
    await runScenario("z-optional-shorthand");
  });

  it("does not match `.toString()` or other Object.prototype methods as optional shorthands", async () => {
    await runScenario("z-optional-shorthand.no-prototype-match");
  });

  it("replaces `._def` access with `._zod.def`", async () => {
    await runScenario("def-access");
  });

  it("handles import aliases", async () => {
    await runScenario("import-aliases");
  });

  it("handles namespace imports", async () => {
    await runScenario("import-namespace");
  });

  it("leaves non-Zod code in callbacks of a chain that takes a Zod schema alone", async () => {
    await runScenario("non-zod-callbacks");
  });

  it("handles zod/v3 migrateImportDeclarations", async () => {
    await runScenario("zod-v3-import");
  });

  // https://zod.dev/v4/changelog?id=zfile
  describe("z.file()", () => {
    it("replaces `z.instanceof(File)` with `z.file()`", async () => {
      await runScenario("z-file");
    });
  });

  describe("coercion", () => {
    it("replaces droppped `z.X({ coerce: true })` with `z.coerce.X()`", async () => {
      await runScenario("z-coerce");
    });
  });

  describe("description param", () => {
    it("converts `description` constructor param to `.describe()` method call", async () => {
      await runScenario("description-param");
    });
  });
});

describe("Vue SFC files", () => {
  it("migrates <script lang='ts'> blocks", async () => {
    await runVueScenario("vue.basic-script");
  });

  it("migrates <script setup lang='ts'> blocks", async () => {
    await runVueScenario("vue.script-setup");
  });

  it("migrates both <script> and <script setup> blocks", async () => {
    await runVueScenario("vue.both-scripts");
  });

  it("leaves files without Zod imports unchanged", async () => {
    await runVueScenario("vue.no-zod");
  });
});

describe("Astro SFC files", () => {
  it("migrates frontmatter blocks", async () => {
    await runAstroScenario("astro-sfc.frontmatter");
  });

  it("migrates <script> blocks", async () => {
    await runAstroScenario("astro-sfc.script-block");
  });

  it("migrates both frontmatter and <script> blocks", async () => {
    await runAstroScenario("astro-sfc.both");
  });

  it("leaves files without Zod imports unchanged", async () => {
    await runAstroScenario("astro-sfc.no-zod");
  });
});

describe("Astro", () => {
  // https://v6.docs.astro.build/en/guides/content-collections/#defining-datatypes-with-zod
  describe("runs for Astro", () => {
    it("runs for `astro/zod`", async () => {
      await runScenario("astro.astro-zod");
    });

    it("runs for `astro:schema` and converts import to `astro/zod`", async () => {
      await runScenario("astro.astro-schema");
    });

    it("runs for `astro:content` and converts import to `astro/zod`", async () => {
      await runScenario("astro.astro-content");
    });
  });

  describe("converts deprecated imports", () => {
    it("converts deprecated import and preserves type import", async () => {
      await runScenario("astro.preserve-type-import");
    });

    it("converts deprecated import and preserves alias", async () => {
      await runScenario("astro.preserve-alias");
    });
  });
});

async function runScenario(fixturePath: string, dependencies: string[] = []) {
  const { input, output } = await readFixtures(fixturePath);
  const dependencyFiles = await Promise.all(
    dependencies.map(async (name) => ({
      path: `${name}.ts`,
      text: await readFile(`./test/__scenarios__/${name}.ts`, "utf-8"),
    })),
  );

  const { actual, expected } = await transform(input, output, dependencyFiles);

  expect(actual).toEqual(expected);
}

async function readFixtures(name: string) {
  const input = await readFile(
    `./test/__scenarios__/${name}.input.ts`,
    "utf-8",
  );
  const output = await readFile(
    `./test/__scenarios__/${name}.output.ts`,
    "utf-8",
  );

  return {
    input,
    output,
  };
}

async function transform(
  beforeText: string,
  afterText: string,
  dependencyFiles: { path: string; text: string }[],
  path = "index.tsx",
) {
  const project = new Project({
    useInMemoryFileSystem: true,
    skipFileDependencyResolution: true,
    compilerOptions: {
      allowJs: true,
    },
  });

  dependencyFiles.forEach((file) =>
    project.createSourceFile(file.path, file.text),
  );
  const actualSourceFile = project.createSourceFile(path, beforeText);
  let actual =
    migrateZodV3ToV4(actualSourceFile, { migrateImportDeclarations: true }) ??
    "";

  let expected = project
    .createSourceFile(`expected${extname(path)}`, afterText)
    .getFullText();

  // Format both code the same way so we don't have false positives
  try {
    actual = await prettier.format(actual, { parser: "typescript" });
  } catch {
    throw new Error(`Failed to format actual code:\n\n${actual}`);
  }

  try {
    expected = await prettier.format(expected, { parser: "typescript" });
  } catch {
    throw new Error(`Failed to format expected code:\n\n${expected}`);
  }

  return {
    actual,
    expected,
  };
}

async function runVueScenario(fixturePath: string) {
  const input = await readFile(
    `./test/__scenarios__/${fixturePath}.input.vue`,
    "utf-8",
  );
  const expected = await readFile(
    `./test/__scenarios__/${fixturePath}.output.vue`,
    "utf-8",
  );

  const actual = transformVue(input, `${fixturePath}.vue`);

  expect(actual).toEqual(expected);
}

function transformVue(source: string, filename: string): string {
  const project = new Project({
    useInMemoryFileSystem: true,
    skipFileDependencyResolution: true,
    compilerOptions: {
      allowJs: true,
    },
  });

  const result = migrateVueSource(source, filename, project, {
    migrateImportDeclarations: true,
  });

  return result.content;
}

async function runAstroScenario(fixturePath: string) {
  const input = await readFile(
    `./test/__scenarios__/${fixturePath}.input.astro`,
    "utf-8",
  );
  const expected = await readFile(
    `./test/__scenarios__/${fixturePath}.output.astro`,
    "utf-8",
  );

  const actual = transformAstro(input, `${fixturePath}.astro`);

  expect(actual).toEqual(expected);
}

function transformAstro(source: string, filename: string): string {
  const project = new Project({
    useInMemoryFileSystem: true,
    skipFileDependencyResolution: true,
    compilerOptions: {
      allowJs: true,
    },
  });

  const result = migrateAstroSource(source, filename, project, {
    migrateImportDeclarations: true,
  });

  return result.content;
}
