# Changelog

All notable changes to this project will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

Entries below v1.17.1 were written by hand following the [Keep a Changelog](https://keepachangelog.com) format. Starting with the next release, entries are generated automatically by [release-please](https://github.com/googleapis/release-please) from [Conventional Commits](https://www.conventionalcommits.org).

---

## [1.22.5](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.22.4...v1.22.5) (2026-12-01)


### Bug Fixes

* rename enum accessors on imported schemas ([f8d23f1](https://github.com/nicoespeon/zod-v3-to-v4/commit/f8d23f1b600c5f741f884935e80545165d2e155f)), closes [#210](https://github.com/nicoespeon/zod-v3-to-v4/issues/210)
* skip non-Zod code in callbacks of Zod chains ([30254d8](https://github.com/nicoespeon/zod-v3-to-v4/commit/30254d84bbcc915bcd261b34e08afbbd53ced60a)), closes [#212](https://github.com/nicoespeon/zod-v3-to-v4/issues/212)
* strip superRefine returns in named callbacks ([2d03b18](https://github.com/nicoespeon/zod-v3-to-v4/commit/2d03b18b604315867e9aa04ebb79e292b5d75f88)), closes [#211](https://github.com/nicoespeon/zod-v3-to-v4/issues/211)

## [1.22.4](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.22.3...v1.22.4) (2026-11-30)


### Bug Fixes

* handle namespace imports and instanceof narrowing ([bd323d1](https://github.com/nicoespeon/zod-v3-to-v4/commit/bd323d10e8a1b3a67c2253e44eba2a3159b55890))

## [1.22.3](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.22.2...v1.22.3) (2026-11-09)


### Bug Fixes

* ignore format names in call arguments ([b919365](https://github.com/nicoespeon/zod-v3-to-v4/commit/b919365d2c69f46a33ea0c258f295662d49bb8a4)), closes [#204](https://github.com/nicoespeon/zod-v3-to-v4/issues/204)

## [1.22.2](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.22.1...v1.22.2) (2026-10-28)


### Bug Fixes

* leave non-schema variables alone ([#194](https://github.com/nicoespeon/zod-v3-to-v4/issues/194)) ([e9df96f](https://github.com/nicoespeon/zod-v3-to-v4/commit/e9df96ff2ef051c5b1ef99efdbfc7e94db83c67b))

## [1.22.1](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.22.0...v1.22.1) (2026-10-20)


### Continuous Integration

* publish to npm when a GitHub release is published ([343f286](https://github.com/nicoespeon/zod-v3-to-v4/commit/343f286bf3601bea68ee5ab704349d56f0b6f6f6))

## [1.22.0](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.5...v1.22.0) (2026-10-20)


### Features

* add -y/--yes flag to auto-confirm prompts ([#190](https://github.com/nicoespeon/zod-v3-to-v4/issues/190)) ([ac8514c](https://github.com/nicoespeon/zod-v3-to-v4/commit/ac8514c8bc97891949d73fadfb7e3d5a86c43ca9))


### Bug Fixes

* fail instead of prompting when -y gets an invalid tsconfig ([1d8bf9b](https://github.com/nicoespeon/zod-v3-to-v4/commit/1d8bf9b9b940461ba2a1cfc7ae613b7726ad50f9))
* make -y work without a tsconfig path ([1e0c7a1](https://github.com/nicoespeon/zod-v3-to-v4/commit/1e0c7a162354bc5e250336a46544f0aad4cb4ff2))

## [1.21.5](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.4...v1.21.5) (2026-08-28)


### Bug Fixes

* publish releases on Node 24 LTS ([#178](https://github.com/nicoespeon/zod-v3-to-v4/issues/178)) ([c6f5596](https://github.com/nicoespeon/zod-v3-to-v4/commit/c6f55965792097e508f2d3b9095624e8f355592b))

## [1.21.4](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.3...v1.21.4) (2026-08-28)


### Bug Fixes

* preserve normalization order when hoisting string formats ([#175](https://github.com/nicoespeon/zod-v3-to-v4/issues/175)) ([b16cd0e](https://github.com/nicoespeon/zod-v3-to-v4/commit/b16cd0e136f51d457a70b74f99c9a4bbe98a081b)), closes [#174](https://github.com/nicoespeon/zod-v3-to-v4/issues/174)

## [1.21.3](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.2...v1.21.3) (2026-07-06)


### Bug Fixes

* don't misread key/member names as Zod chain methods ([fc161d6](https://github.com/nicoespeon/zod-v3-to-v4/commit/fc161d6b814683150e8c5d9e25cefece476c5637)), closes [#166](https://github.com/nicoespeon/zod-v3-to-v4/issues/166)
* remove duplicated @types/estree key from lockfile ([121e999](https://github.com/nicoespeon/zod-v3-to-v4/commit/121e999bd6744ef6bed3e093b4020221faec0ddb))

## [1.21.2](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.1...v1.21.2) (2026-05-19)


### Bug Fixes

* don't lift `description` out of extension methods like `.openapi()` ([d07862b](https://github.com/nicoespeon/zod-v3-to-v4/commit/d07862b99e4c6042ca30b1d55176345a70a9a2c9)), closes [#157](https://github.com/nicoespeon/zod-v3-to-v4/issues/157)

## [1.21.1](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.21.0...v1.21.1) (2026-04-16)


### Bug Fixes

* set explicit `rootDir` in build tsconfig ([8402dcd](https://github.com/nicoespeon/zod-v3-to-v4/commit/8402dcdc036430ca7d63b63f74924872a5289fde))

## [1.21.0](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.20.0...v1.21.0) (2026-04-16)


### Features

* transform enum `.Values` to `.enum` ([80ef4e7](https://github.com/nicoespeon/zod-v3-to-v4/commit/80ef4e7537e7269ffae0ab81881bb9ca6145135a))
* transform enum `.Values` to `.enum` ([#142](https://github.com/nicoespeon/zod-v3-to-v4/issues/142)) ([7482353](https://github.com/nicoespeon/zod-v3-to-v4/commit/7482353f1e72dcdb9a737435c31cf506b935fc35))


### Bug Fixes

* preserve prefix when trimming middle generic of `z.ZodType<A, B, C>` ([656ec05](https://github.com/nicoespeon/zod-v3-to-v4/commit/656ec05ee2f593279eaf9926cd1ea840c847a6bc))
* transform `schema.array().nonempty()` to `z.tuple([schema], schema)` ([6e521ee](https://github.com/nicoespeon/zod-v3-to-v4/commit/6e521eeee9e89e684def0e62db35955cc89d5497))
* transform `ZodSchema<A, B, C>` to `ZodType<A, C>` ([e795b95](https://github.com/nicoespeon/zod-v3-to-v4/commit/e795b954d142d46e93092258d89a93ba3e67707e))
* transform non-string literal values of `required_error` ([36831a8](https://github.com/nicoespeon/zod-v3-to-v4/commit/36831a8a518a339a23d8e4d3de7bc48cc865f439))
* transform non-string literal values of `required_error` ([#144](https://github.com/nicoespeon/zod-v3-to-v4/issues/144)) ([bf540e3](https://github.com/nicoespeon/zod-v3-to-v4/commit/bf540e35ee84a4450c1b7690569ecdf012710b7f))

## [1.20.0](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.19.1...v1.20.0) (2026-03-19)


### Features

* convert .refine() function-form error params to plain object ([ecba615](https://github.com/nicoespeon/zod-v3-to-v4/commit/ecba6155edf93c512d697a346a9ec56ac8a5369d)), closes [#131](https://github.com/nicoespeon/zod-v3-to-v4/issues/131)

## [1.19.1](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.19.0...v1.19.1) (2026-03-13)


### Bug Fixes

* clean up virtual source files when SFC migration fails ([333ea1b](https://github.com/nicoespeon/zod-v3-to-v4/commit/333ea1b0c94d7e6c64a8bbec1879a048bcdb85e0)), closes [#129](https://github.com/nicoespeon/zod-v3-to-v4/issues/129)
* don't convert nested z.object() when only the outer has .passthrough()/.strict() ([92b596f](https://github.com/nicoespeon/zod-v3-to-v4/commit/92b596f2cdf6c47ff3cf33e18f5cca260051e006)), closes [#128](https://github.com/nicoespeon/zod-v3-to-v4/issues/128)

## [1.19.0](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.18.0...v1.19.0) (2026-03-09)


### Features

* convert z.Zod*.create() calls to public API equivalents ([2636875](https://github.com/nicoespeon/zod-v3-to-v4/commit/26368758ef170707373b25b5f4b7a516071567b1)), closes [#79](https://github.com/nicoespeon/zod-v3-to-v4/issues/79)


### Bug Fixes

* use z.flattenError() for .flatten() and .formErrors conversions ([83ec4f4](https://github.com/nicoespeon/zod-v3-to-v4/commit/83ec4f4b8bc7e1a48563e6f0cf932a77f60ff60f))

## [1.18.0](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.17.3...v1.18.0) (2026-03-08)


### Features

* convert `z.instanceof(File)` to `z.file()` ([909f9ff](https://github.com/nicoespeon/zod-v3-to-v4/commit/909f9ff30a6b030a9a8504259a2e58252ce881ff)), closes [#11](https://github.com/nicoespeon/zod-v3-to-v4/issues/11)


### Bug Fixes

* transform z.function() args into .function() not trailing methods ([fdaf1e4](https://github.com/nicoespeon/zod-v3-to-v4/commit/fdaf1e4284f333d29b0b4b409c96adf6eb07f62e)), closes [#78](https://github.com/nicoespeon/zod-v3-to-v4/issues/78)

## [1.17.3](https://github.com/nicoespeon/zod-v3-to-v4/compare/v1.17.2...v1.17.3) (2026-03-07)


### Bug Fixes

* trigger release ([0501551](https://github.com/nicoespeon/zod-v3-to-v4/commit/050155104ddf82b24326822c34fa8e4e5d3fadca))

## [1.17.2](https://github.com/nicoespeon/zod-v3-to-v4/compare/1.17.1...v1.17.2) (2026-03-07)


### Bug Fixes

* only convert .default() to .prefault() when chain has behavior-changing APIs ([2e6cafa](https://github.com/nicoespeon/zod-v3-to-v4/commit/2e6cafa4ab0be2ee836d03e09e48585bd469288c))
* only convert description param to .describe() on Zod calls ([60ec880](https://github.com/nicoespeon/zod-v3-to-v4/commit/60ec880619ac5957c6d46d9926f46dd10a97123a)), closes [#109](https://github.com/nicoespeon/zod-v3-to-v4/issues/109)

## [1.17.1] - 2026-02-19

### Fixed

- Fix crash when code contains `.toString()` or other `Object.prototype` methods in transform callbacks. The `in` operator matched prototype chain properties (e.g. `toString`, `valueOf`, `constructor`) as optional shorthands. [#105](https://github.com/nicoespeon/zod-v3-to-v4/issues/105)

## [1.17.0] - 2026-02-15

### Added

- Support for Astro Single File Components (`.astro` files). The codemod now discovers and migrates Zod schemas within frontmatter and `<script>` blocks. [#93](https://github.com/nicoespeon/zod-v3-to-v4/issues/93)
- Migrate `ZodType<Output, Def, Input>` generics to `ZodType<Output, Input>` (drops the middle `Def` parameter)
- Migrate `z.ostring()`, `z.onumber()`, `z.oboolean()` to `z.string().optional()`, `z.number().optional()`, `z.boolean().optional()`
- Migrate `._def` access to `._zod.def`

## [1.16.0] - 2026-02-12

### Added

- Convert `description` param to `.describe()` call. [#100](https://github.com/nicoespeon/zod-v3-to-v4/pull/100)

## [1.15.0] - 2026-01-25

### Added

- Support for Vue Single File Components (`.vue` files). The codemod now discovers and migrates Zod schemas within `<script>` and `<script setup>` blocks. [#23](https://github.com/nicoespeon/zod-v3-to-v4/issues/23)

### Changed

- Preserve returned CallExpressions in `.superRefine()` callbacks, as they may have side-effects. [#86](https://github.com/nicoespeon/zod-v3-to-v4/issues/86)

## [1.14.0] - 2026-01-23

### Added

- Strip return values from `.superRefine()` callbacks. In Zod v4, `superRefine` must return `void`/`undefined`, but v3 allowed returning any value. The codemod now transforms `return <value>;` to `return;` within superRefine callbacks. [#86](https://github.com/nicoespeon/zod-v3-to-v4/issues/86)

### Fixed

- Fix `.error.errors` → `.error.issues` transformation not working when the variable is initialized from a chained method call (e.g., `const result = z.string().safeParse(input)`). The AST traversal now correctly handles `CallExpression` nodes in method chains. [#67](https://github.com/nicoespeon/zod-v3-to-v4/issues/67)

## [1.13.0] - 2026-01-18

### Changed

- Optimized how we collect indirect Zod references to improve performances.

## [1.12.1] - 2026-01-09

### Fixed

- Make `zod` an actual dependency instead of a dev dependency. This issue was introduced with v1.11.0 and could prevent the codemod from running correctly. [#83](https://github.com/nicoespeon/zod-v3-to-v4/issues/83)

## [1.12.0] - 2026-01-07

### Added

- Migrate deprecated `z.setErrorMap()` to `z.config({ customError })` and `z.ZodErrorMap` to `z.core.$ZodErrorMap`. ([#65](https://github.com/nicoespeon/zod-v3-to-v4/issues/65))

### Fixed

- Fix `.strict()` (and similar) on schema references incorrectly transforming the parent `z.object()`. Now `UserSchema.pick({ id: true }).strict()` correctly becomes `z.strictObject(UserSchema.pick({ id: true }).shape)`. ([#80](https://github.com/nicoespeon/zod-v3-to-v4/issues/80))

## [1.11.0] - 2025-12-30

### Added

- The codemod now supports classic monorepo structures with a top-level `tsconfig.json` that [has references to others](https://www.typescriptlang.org/docs/handbook/project-references.html). [#62](https://github.com/nicoespeon/zod-v3-to-v4/issues/62)
- The codemod can now migrate more indirect Zod references, such as derived schemas that were missed before. [#64](https://github.com/nicoespeon/zod-v3-to-v4/issues/64). For instance:

  ```ts
  const baseSchema = z.number().int().min(3);

  // 👇 Now, this one will be migrated too!
  const derivedSchema = baseSchema.max(10).refine((value) => value % 2 === 0, {
    message: "Value must be even",
  });
  ```

### Fixed

- Nested `z.array().nonempty()` failed to migrate. They are properly handled now. [#63](https://github.com/nicoespeon/zod-v3-to-v4/issues/63)

## [1.10.0] - 2025-12-15

### Added

- Migrate `result.error.errors` to `result.error.issues`. Thanks @matsjfunke for the suggestion ([#60](https://github.com/nicoespeon/zod-v3-to-v4/issues/60))

## [1.9.0] - 2025-12-12

### Added

- Support Astro v6 migration. They are upgrading from Zod 3 to Zod 4. The codemod will take care of updating the imports to the new `astro/zod`. Thanks [@HiDeoo](https://github.com/HiDeoo) for this one! ([#33](https://github.com/nicoespeon/zod-v3-to-v4/issues/33))

## [1.8.0] - 2025-12-11

### Added

- Migrates deleted Zod types to their v4 replacements. Thanks [@gajus](https://github.com/gajus) for reporting them:
  - `SafeParseReturnType<I, O>` → `ZodSafeParseResult<O>` (keeps only the output type) ([#30](https://github.com/nicoespeon/zod-v3-to-v4/issues/31))
  - `ZodTypeAny` → `ZodType` ([#31](https://github.com/nicoespeon/zod-v3-to-v4/issues/31))
  - `AnyZodObject` → `ZodRecord<any, any>` ([#32](https://github.com/nicoespeon/zod-v3-to-v4/issues/32))

## [1.7.1] - 2025-11-28

### Fixed

- Converts `ZodSchema` into `ZodType` instead of `ZodJSONSchema`, which was a mistake ([#28](https://github.com/nicoespeon/zod-v3-to-v4/pull/28))

## [1.7.0] - 2025-11-05

### Added

- Supports `z.string().ip/cidr({ version })` patterns to directly migrate to the appropriate method instead of the union. E.g., `z.string().ip({ version: "v4" })` => `z.ipv4()`. Thanks [@Schrubitteflau](https://github.com/Schrubitteflau) for reporting and implementing! ([#26](https://github.com/nicoespeon/zod-v3-to-v4/pull/26))

## [1.6.1] - 2025-10-27

### Fixed

- Fixed an issue where `z.string().ip()` and `z.string().cidr()` would incorrectly migrate `safeParse()` (and others) as part of the union when migrating to `z.union([z.ipv4(), z.ipv6()])` and `z.union([z.cidrv4(), z.cidrv6()])` respectively. ([#25](https://github.com/nicoespeon/zod-v3-to-v4/pull/25))

## [1.6.0] - 2025-10-06

### Added

- The codemod now migrates code that imports from `zod/v3` explicitly. It will migrate the patterns and update the import to be `zod` directly, as it assumes you have migrated the dependency to v4 already. ([#24](https://github.com/nicoespeon/zod-v3-to-v4/pull/24))

## [1.5.0] - 2025-10-06

### Added

- The codemod now resolves indirect references to Zod than before. For example, `validatedFields.error.flatten()` will now be correctly transformed into `z.treeifyError(validatedFields.error)` by following the definition of `validatedFields` up until the first Zod reference or import. ([#19](https://github.com/nicoespeon/zod-v3-to-v4/pull/19))
- Converts `z.X({ coerce: true })` to `z.coerce.X()` where `X` is one of `bigint`, `boolean`, `date`, `number`, or `string`. ([#22](https://github.com/nicoespeon/zod-v3-to-v4/pull/22))

## [1.4.0] - 2025-08-22

### Added

- Rename `schema.Enum` into `schema.enum` if `schema` comes from `z.enum()`. ([#16](https://github.com/nicoespeon/zod-v3-to-v4/pull/16))
- Migrate the deprecated `ZodIssueCode` into literal strings, as recommended. ([#8](https://github.com/nicoespeon/zod-v3-to-v4/pull/8)). Some codes where removed, so they are mapped to a valid literal strings that seems the most appropriate:

```
| ZodIssueCode (v3)           | Literal string (v4) |
| --------------------------- | ------------------- |
| custom                      | "custom"            |
| invalid_type                | "invalid_type"      |
| unrecognized_keys           | "unrecognized_keys" |
| too_big                     | "too_big"           |
| too_small                   | "too_small"         |
| not_multiple_of             | "not_multiple_of"   |
| invalid_union               | "invalid_union"     |
| invalid_literal             | "invalid_type"      |
| invalid_union_discriminator | "invalid_union"     |
| invalid_enum_value          | "invalid_type"      |
| invalid_arguments           | "invalid_type"      |
| invalid_return_type         | "invalid_type"      |
| invalid_date                | "invalid_type"      |
| invalid_string              | "invalid_type"      |
| invalid_intersection_types  | "invalid_type"      |
| not_finite                  | "invalid_type"      |
```

## [1.3.0] - 2025-08-22

### Changed

- Codemod now replaces top-level API when they have args, such as `z.string().url("Please enter a valid URL")` => `z.url("Please enter a valid URL")`. ([#18](https://github.com/nicoespeon/zod-v3-to-v4/pull/18))

### Fixed

- The codemod was a bit too greedy when migrating `z.record()` patterns and would sometimes add incorrect `z.string()` params to its parent call expression (e.g., `z.array(z.record(…))` -> `z.array(z.string(), z.record(…))`). Not anymore! ([#17](https://github.com/nicoespeon/zod-v3-to-v4/pull/17))

## [1.2.0] - 2025-08-13

## Changed

- Stop migrating zod imports to `zod/v4`. It's a valid transformation, but it's only useful if you plan on staying on v3.25, which is probably not your intention when using this codemod. It's only helpful for testing purposes, so we can typecheck both v3 (before) and v4 (after). But it's not useful for users. ([#15](https://github.com/nicoespeon/zod-v3-to-v4/pull/15))

## [1.1.5] - 2025-08-11

### Fixed

- The codemod used to migrate the following methods that were looking like Zod API, although they didn't belong to Zod: `.addIssue()`, `.addIssues()`, `.format()`, `.flatten()`, and `.formErrors`. This has been fixed ([#13](https://github.com/nicoespeon/zod-v3-to-v4/pull/13)). It may result in the codemod missing some transformations now, but at least it won't break your code. Please [report any missing transformation as an enhancement](https://github.com/nicoespeon/zod-v3-to-v4/issues/new?assignees=&labels=enhancement&template=enhancement.md&title=) for the codemod.
- Don't fail migration when matching nested arguments that are not related Zod. E.g. `z.string().url().safeParse(stripeSession.url)` won't attempt to transform `stripeSession.url` anymore ([#14](https://github.com/nicoespeon/zod-v3-to-v4/pull/14)).

## [1.1.4] - 2025-08-03

### Fixed

- Don't replace `z.coerce` with top-level APIs because it would change the behaviour ([#12](https://github.com/nicoespeon/zod-v3-to-v4/pull/12)).
- Target more specifically the descendants of Zod references to avoid transforming code that doesn't belong to Zod ([#9](https://github.com/nicoespeon/zod-v3-to-v4/pull/9)).
- Support chained `.or()`, `.and()` and `.pipe()` schemas. So transforming `z.string().or(z.number().int())` produces the expected code without messing it up ([#10](https://github.com/nicoespeon/zod-v3-to-v4/pull/10)).

## [1.1.3] - 2025-07-29

### Fixed

- Fix replacements for `required_error` and `invalid_type_error` when they are variables ([#7](https://github.com/nicoespeon/zod-v3-to-v4/pull/7)).

## [1.1.2] - 2025-07-28

### Fixed

- Fix `errorMap` transformations when the function body is an arrow function ([#6](https://github.com/nicoespeon/zod-v3-to-v4/pull/6)).

## [1.1.1] - 2025-07-25

### Fixed

- Stop transforming `message` property keys to `error` when they don't belong to a Zod schema. It was happening in some cases if there was a Zod reference within scope.

## [1.1.0] - 2025-07-25

### Added

- Transform deprecated `z.object().merge()` to `z.object().extend()`
- Support for `z.string().date()`, `z.string().time()`, `z.string().datetime()`, and `z.string().duration()` to `z.iso.*()` ([#4](https://github.com/nicoespeon/zod-v3-to-v4/pull/4))
- Passing an enum as the first argument of a `z.record()` will now be migrated to `z.partialRecord()` [to preserve the partial type](https://zod.dev/v4/changelog?id=improves-enum-support).

### Fixed

- Fixed some scenarios where nested `z.object()` would produced an invalid `z.undefined()` ([#3](https://github.com/nicoespeon/zod-v3-to-v4/issues/3)).
- Sometimes, the codemod would try to migrate unrelated `message` keys to an `error` one, producing invalid code while doing so. This should be fixed now.
- `z.record()` is now correctly migrated when using a custom key type (e.g. `z.record(Device)` => `z.record(z.string(), Device)`).

## [1.0.2] - 2025-07-24

### Fixed

Anything that wasn't named `tsconfig.json` was not considered a valid tsconfig ([#2](https://github.com/nicoespeon/zod-v3-to-v4/issues/2)). This has been fixed.

The CLI now works with any JSON file (such as `tsconfig.base.json`).

## [1.0.1] - 2025-07-24

### Fixed

- **Nested object transformations**: Fixed issue where nested `z.object().strict()` transformations were not handled correctly ([#1](https://github.com/nicoespeon/zod-v3-to-v4/issues/1))
- **Error handling**: Added proper error handling to prevent crashes when migration fails on individual files
- **Developer experience**: Improved error messages with file paths and links to issue reporting

## [1.0.0] - 2025-07-23

**Initial release** of the Zod v3 to v4 migration codemod

### Added

- **Interactive CLI** that prompts for `tsconfig.json` path and automatically migrates all TypeScript files
- **Non-interactive CLI** support for scripted usage (e.g., CI pipelines)
- **Comprehensive migration support** for all major Zod v3 to v4 breaking changes:

#### Import Migration

- Automatically updates import statements from `"zod"` to `"zod/v4"`
- Preserves import aliases and named imports

#### Error Customization Migration

- Converts deprecated `message` key to `error` function
- Replaces `invalid_type_error` and `required_error` with unified `error` function
- Migrates `errorMap` to `error` function syntax
- Updates ZodError handling: `error.format()` and `error.flatten()` → `z.treeifyError(error)`
- Converts `error.formErrors` → `z.treeifyError(error)`
- Migrates `error.addIssue()` to direct `error.issues.push()` calls
- Updates ZodIssue structure: adds required `input` property and renames `type` to `origin`

#### Schema API Migration

- **String schemas**: Migrates validation methods to top-level API
  - `z.string().email()` → `z.email()`
  - `z.string().uuid()` → `z.uuid()`
  - `z.string().url()` → `z.url()`
  - `z.string().emoji()` → `z.emoji()`
  - `z.string().base64()` → `z.base64()`
  - `z.string().base64url()` → `z.base64url()`
  - `z.string().nanoid()` → `z.nanoid()`
  - `z.string().cuid()` → `z.cuid()`
  - `z.string().cuid2()` → `z.cuid2()`
  - `z.string().ulid()` → `z.ulid()`
  - `z.string().ip()` → `z.union([z.ipv4(), z.ipv6()])`
  - `z.string().cidr()` → `z.union([z.cidrv4(), z.cidrv6()])`

- **Number schemas**: Migrates integer validation to top-level API
  - `z.number().int()` → `z.int()`
  - `z.number().safe()` → `z.int()`

- **Object schemas**: Migrates unknown key handling to top-level API
  - `z.object().passthrough()` → `z.passthrough()`
  - `z.object().strict()` → `z.strict()`
  - `z.object().strip()` → `z.strip()`

- **Array schemas**: Migrates non-empty arrays to top-level API
  - `z.array().nonempty()` → `z.tuple([schema], schema)`

- **Function schemas**: Migrates to new input/output syntax
  - `z.function().args().returns()` → `z.function({ input: [...], output: ... })`

- **Record schemas**: Migrates to top-level API
  - `z.record(z.string())` → `z.record(z.string(), z.string())`

- **Enum and Default schemas**: Migrates to new APIs
  - Renames `z.default()` → `z.prefault()`
  - Renames `z.nativeEnum()` → `z.enum()`
  - Updates `ZodSchema` type references → `ZodJSONSchema`

### Usage

```bash
# Interactive mode
npx zod-v3-to-v4

# Non-interactive mode
npx zod-v3-to-v4 path/to/tsconfig.json
```

---

**Note**: This codemod requires that you have already upgraded your Zod dependency to v4. The tool will automatically transform your code to use the new v4 syntax and APIs.

For more information about Zod v4 changes, see the [official migration guide](https://zod.dev/v4/changelog).

<!-- Links -->

[1.17.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.17.0...1.17.1
[1.17.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.16.0...1.17.0
[1.16.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.15.0...1.16.0
[1.15.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.14.0...1.15.0
[1.14.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.13.0...1.14.0
[1.13.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.12.1...1.13.0
[1.12.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.12.0...1.12.1
[1.12.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.11.0...1.12.0
[1.11.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.10.0...1.11.0
[1.10.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.9.0...1.10.0
[1.9.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.8.0...1.9.0
[1.8.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.7.1...1.8.0
[1.7.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.7.0...1.7.1
[1.7.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.6.1...1.7.0
[1.6.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.6.0...1.6.1
[1.6.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.5.0...1.6.0
[1.5.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.4.0...1.5.0
[1.4.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.3.0...1.4.0
[1.3.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.2.0...1.3.0
[1.2.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.5...1.2.0
[1.1.5]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.4...1.1.5
[1.1.4]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.3...1.1.4
[1.1.3]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.2...1.1.3
[1.1.2]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.1...1.1.2
[1.1.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.0.2...1.1.0
[1.0.2]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.0.1...1.0.2
[1.0.1]: https://github.com/nicoespeon/zod-v3-to-v4/compare/1.0.0...1.0.1
[1.0.0]: https://github.com/nicoespeon/zod-v3-to-v4/compare/84de37227de3b85c13458b6637b57b7cc95a799b...1.0.0
