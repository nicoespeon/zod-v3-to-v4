import {
  CallExpression,
  Node,
  PropertyAccessExpression,
  SyntaxKind,
} from "ts-morph";
import { getDirectDescendantsOfKind, type ZodNode } from "./zod-node.ts";

export function convertZNumberPatternsToZInt(node: ZodNode, zodName: string) {
  convertNameToTopLevelApi(node, {
    zodName,
    oldName: "number",
    renames: [{ name: "int" }, { name: "safe", newName: "int" }],
  });
}

export function convertZStringPatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  convertNameToTopLevelApi(node, {
    zodName,
    oldName: "string",
    renames: [
      { name: "email" },
      { name: "uuid" },
      { name: "url" },
      { name: "emoji" },
      { name: "base64" },
      { name: "base64url" },
      { name: "nanoid" },
      { name: "cuid" },
      { name: "cuid2" },
      { name: "ulid" },
      { name: "date", newName: "iso.date" },
      { name: "time", newName: "iso.time" },
      { name: "datetime", newName: "iso.datetime" },
      { name: "duration", newName: "iso.duration" },
    ],
  });

  convertNameToTopLevelApiAndWrapInUnion(node, {
    zodName,
    oldName: "string",
    nameToWrap: "ip",
    renames: [{ name: "ipv4" }, { name: "ipv6" }],
  });

  convertNameToTopLevelApiAndWrapInUnion(node, {
    zodName,
    oldName: "string",
    nameToWrap: "cidr",
    renames: [{ name: "cidrv4" }, { name: "cidrv6" }],
  });
}

export function convertZCoercePatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  const names = ["bigint", "boolean", "date", "number", "string"];

  getDirectDescendantsOfKind(node, SyntaxKind.CallExpression)
    // Start from the deepest, otherwise we can't get info from removed nodes
    .reverse()
    .filter((e) => {
      const expression = e.getExpression();
      if (!expression.isKind(SyntaxKind.PropertyAccessExpression)) {
        return false;
      }

      const [firstArgument, ...otherArgs] = e.getArguments();
      if (
        otherArgs.length > 0 ||
        !firstArgument?.isKind(SyntaxKind.ObjectLiteralExpression)
      ) {
        return false;
      }

      const propertiesNames = firstArgument
        .getProperties()
        .map((p) => ("getName" in p ? p.getName() : ""));

      return (
        names.includes(expression.getName()) &&
        propertiesNames.includes("coerce")
      );
    })
    .forEach((e) => {
      const expression = e.getExpression();
      if (!expression.isKind(SyntaxKind.PropertyAccessExpression)) {
        return;
      }

      const [firstArgument, ...otherArgs] = e.getArguments();
      if (
        otherArgs.length > 0 ||
        !firstArgument?.isKind(SyntaxKind.ObjectLiteralExpression)
      ) {
        return;
      }

      // Delete `coerce` property
      firstArgument
        .getProperties()
        .filter((p) => "getName" in p && p.getName() === "coerce")
        .forEach((p) => p.remove());

      // If only `{}` is left, remove it
      if (firstArgument.getProperties().length === 0) {
        e.removeArgument(firstArgument);
      }

      expression.replaceWithText(`${zodName}.coerce.${expression.getName()}`);
    });
}

export function convertZObjectPatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  // First, convert z.object() methods like .strict() or .passthrough()
  convertObjectMethodOnSchemaReference(node, zodName);

  convertNameToTopLevelApi(node, {
    zodName,
    oldName: "object",
    renames: [
      { name: "strict", newName: "strictObject" },
      { name: "passthrough", newName: "looseObject" },
      { name: "strip", newName: "object" },
      { name: "nonstrict", newName: "object" },
    ],
    omitArgs: true,
  });

  convertZObjectMergeToExtend(node);
}

/**
 * @example
 * UserSchema.pick({ id: true }).strict()
 * // becomes
 * z.strictObject(UserSchema.pick({ id: true }).shape)
 */
function convertObjectMethodOnSchemaReference(node: ZodNode, zodName: string) {
  const methodMappings: Record<string, string> = {
    strict: "strictObject",
    passthrough: "looseObject",
    strip: "object",
    nonstrict: "object",
  };
  const methodNames = Object.keys(methodMappings);

  getDirectDescendantsOfKind(node, SyntaxKind.PropertyAccessExpression)
    // Start from the deepest to handle nested cases
    .reverse()
    .filter((e) => methodNames.includes(e.getName()))
    .forEach((propertyAccess) => {
      const methodName = propertyAccess.getName();
      const parent = propertyAccess.getFirstAncestorByKind(
        SyntaxKind.CallExpression,
      );
      if (!parent || parent.getExpression() !== propertyAccess) {
        return;
      }

      const baseExpression = propertyAccess.getExpression();
      const baseText = baseExpression.getText();

      const hasZObjectInChain = baseExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        .some(
          (e) =>
            e.getName() === "object" && e.getExpression().getText() === zodName,
        );
      if (hasZObjectInChain) {
        return;
      }

      if (
        baseExpression.isKind(SyntaxKind.CallExpression) &&
        baseExpression
          .getExpression()
          .isKind(SyntaxKind.PropertyAccessExpression)
      ) {
        const propAccess = baseExpression.getExpression();
        if (
          propAccess.isKind(SyntaxKind.PropertyAccessExpression) &&
          propAccess.getName() === "object" &&
          propAccess.getExpression().getText() === zodName
        ) {
          return;
        }
      }

      // This is a schema reference with .strict(), etc.
      // Transform it to `z.strictObject(schemaRef.shape)`
      const newName = methodMappings[methodName];
      parent.replaceWithText(`${zodName}.${newName}(${baseText}.shape)`);
    });
}

function convertZObjectMergeToExtend(node: ZodNode) {
  getDirectDescendantsOfKind(node, SyntaxKind.PropertyAccessExpression)
    .filter((e) => e.getName() === "merge")
    .forEach((e) => {
      const parent = e.getFirstAncestorByKind(SyntaxKind.CallExpression);
      if (!parent) {
        return;
      }

      const [firstArg, ...otherArgs] = parent.getArguments();
      if (!firstArg || otherArgs.length > 0) {
        return;
      }

      // Swap the first argument with its shape property
      parent.insertArgument(0, `${firstArg.getText()}.shape`);
      parent.removeArgument(1);
      e.getNameNode().replaceWithText("extend");
    });
}

export function convertZArrayPatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  const oldName = "array";
  const names = ["nonempty"];

  getCallExpressionsToConvert(node, {
    oldName,
    names,
  })
    // Start from the deepest, otherwise we can't get info from removed nodes
    .reverse()
    .forEach((callExpression) => {
      // Remove deprecated names from the chain
      callExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        .filter((expression) => names.includes(expression.getName()))
        .forEach((expression) => {
          const parent = expression.getFirstAncestorByKind(
            SyntaxKind.CallExpression,
          );
          parent?.replaceWithText(expression.getExpression().getText());
        });

      // Replace old name with top-level API
      callExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        .filter((e) => e.getName() === oldName)
        .forEach((e) => {
          const parent = e.getParentIfKind(SyntaxKind.CallExpression);
          if (!parent) {
            return;
          }

          // `z.array(schema)` exposes the element via the call argument,
          // `schema.array()` exposes it via the property access expression.
          const arraySchemaArg = parent.getArguments()[0];
          const elementText = arraySchemaArg
            ? arraySchemaArg.getText()
            : e.getExpression().getText();

          if (arraySchemaArg) {
            parent.removeArgument(arraySchemaArg);
          }
          parent.addArgument(`[${elementText}], ${elementText}`);
          e.replaceWithText(`${zodName}.tuple`);
        });
    });
}

export function convertZFunctionPatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  const oldName = "function";
  const names = ["args", "returns"];

  getCallExpressionsToConvert(node, {
    oldName,
    names,
  })
    .filter((callExpression) => {
      const functionAccess = callExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        .find((e) => e.getName() === oldName);
      return functionAccess?.getExpression().getText() === zodName;
    })
    .forEach((callExpression) => {
      let inputText: string | undefined;
      let outputText: string | undefined;

      // Remove deprecated names from the chain
      callExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        // Start from the deepest, otherwise we can't get info from removed nodes
        .reverse()
        .filter((expression) => names.includes(expression.getName()))
        .forEach((expression) => {
          const parent = expression.getFirstAncestorByKind(
            SyntaxKind.CallExpression,
          );
          if (expression.getName() === "args") {
            inputText = `[${parent
              ?.getArguments()
              .map((arg) => arg.getText())
              .join(", ")}]`;
          } else if (expression.getName() === "returns") {
            outputText = parent?.getArguments()[0]?.getText();
          }
          parent?.replaceWithText(expression.getExpression().getText());
        });

      const functionCall = callExpression
        .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
        .find((e) => e.getName() === oldName)
        ?.getFirstAncestorByKind(SyntaxKind.CallExpression);
      functionCall?.addArgument(
        `{ input: ${inputText}, output: ${outputText} }`,
      );
    });
}

export function convertZRecordPatternsToTopLevelApi(
  node: ZodNode,
  zodName: string,
) {
  getDirectDescendantsOfKind(node, SyntaxKind.PropertyAccessExpression)
    .filter((e) => e.getName() === "record")
    .map((expression) => expression.getParent())
    .filter((e): e is CallExpression => !!e?.isKind(SyntaxKind.CallExpression))
    .forEach((e) => {
      const [firstArg, ...otherArgs] = e.getArguments();
      if (!firstArg) {
        return;
      }

      // Make sure `z.record()` has at least 2 args
      if (otherArgs.length === 0) {
        e.insertArgument(0, `${zodName}.string()`);
        return;
      }

      // Preserve partial types when `z.enum()` is used as the key
      if (firstArg.getText().startsWith(`${zodName}.enum`)) {
        e.getExpression().replaceWithText(`${zodName}.partialRecord`);
      }
    });
}

type NodeToConvert = ZodNode | CallExpression | undefined;

function convertNameToTopLevelApi(
  node: NodeToConvert,
  options: ConvertNameOptions,
) {
  const { zodName, oldName, renames } = options;
  const names = renames.map(({ name }) => name);

  const callExpressions = getCallExpressionsToConvert(node, { oldName, names });
  if (callExpressions.length > 1) {
    // If we have more than one node to transform, start from the most nested
    // to avoid issue described here: https://github.com/dsherret/ts-morph/issues/512
    callExpressions.reverse();
  }

  callExpressions.forEach((callExpression) => {
    // `z.coerce.a().b()` should not be replaced like `z.a().b()`
    const firstPropertyAccessExpressionName = callExpression
      .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
      .map((i) => i.getName())
      .at(-1);
    if (firstPropertyAccessExpressionName === "coerce") {
      return;
    }

    const name = getChainPropertyAccessExpressions(callExpression)
      .map((expression) => expression.getName())
      .find((chainName) => names.includes(chainName));

    const match = renames.find((r) => r.name === name);
    if (!match) {
      return;
    }

    const newName = match.newName ?? match.name;

    const pipedChain = buildPipedChain(callExpression, {
      zodName,
      formatName: match.name,
      newName,
    });
    if (pipedChain) {
      callExpression.replaceWithText(pipedChain);
      return;
    }

    let argsText = "";

    // Remove deprecated names from the chain
    getChainPropertyAccessExpressions(callExpression)
      .filter((expression) => names.includes(expression.getName()))
      .forEach((expression) => {
        const parent = expression.getFirstAncestorByKind(
          SyntaxKind.CallExpression,
        );
        if (parent?.getExpression() !== expression) {
          return;
        }

        // Collect existing args to move them to top-level API
        argsText = parent
          .getArguments()
          .map((arg) => arg.getText())
          .join(", ");

        parent.replaceWithText(expression.getExpression().getText());
      });

    // Walk only the direct expression chain to avoid renaming nested
    // z.object() calls inside arguments
    const target = findPropertyAccessInChain(callExpression, oldName);
    if (target) {
      if (options.omitArgs) {
        target.replaceWithText(`${zodName}.${newName}`);
      } else {
        target
          .getParent()
          ?.replaceWithText(`${zodName}.${newName}(${argsText})`);
      }
    }
  });
}

type ConvertNameOptions = {
  zodName: string;
  oldName: string;
  renames: { name: string; newName?: string }[];
  omitArgs?: boolean;
};

// Zod applies string checks in chain order, so `.trim()` before a format
// normalizes the value first. Hoisting the format to the top-level API would
// validate before normalizing, which silently rejects inputs that used to pass.
function buildPipedChain(
  callExpression: CallExpression,
  {
    zodName,
    formatName,
    newName,
  }: { zodName: string; formatName: string; newName: string },
) {
  const chain = getChainPropertyAccessExpressions(callExpression).reverse();
  const formatIndex = chain.findIndex((e) => e.getName() === formatName);

  const format = chain[formatIndex];
  const formatCall = format?.getParent();
  if (!format || !formatCall?.isKind(SyntaxKind.CallExpression)) {
    return undefined;
  }

  const beforeFormat = format.getExpression();
  if (!normalizesBeforeValidating(beforeFormat)) {
    return undefined;
  }

  const trailing = chain.slice(formatIndex + 1).map(toCallText);
  const calls = trailing.filter((call) => call !== undefined);
  // A chained property that isn't a call, we can't rebuild the chain safely
  if (calls.length !== trailing.length) {
    return undefined;
  }

  // Only string schemas have these, they wouldn't exist on the pipe
  const isStringCheck = (call: { name: string }) =>
    STRING_CHECK_METHODS.includes(call.name);
  const checks = textOf(calls.filter(isStringCheck));
  const wrappers = textOf(calls.filter((call) => !isStringCheck(call)));

  const topLevelFormat = `${zodName}.${newName}(${getArgsText(formatCall)})`;
  return `${beforeFormat.getText()}.pipe(${topLevelFormat}${checks})${wrappers}`;
}

function normalizesBeforeValidating(beforeFormat: Node) {
  return getChainPropertyAccessExpressions(beforeFormat).some((e) =>
    NORMALIZING_METHODS.includes(e.getName()),
  );
}

const NORMALIZING_METHODS = ["trim", "toLowerCase", "toUpperCase"];

const STRING_CHECK_METHODS = [
  ...NORMALIZING_METHODS,
  "min",
  "max",
  "length",
  "nonempty",
  "regex",
  "includes",
  "startsWith",
  "endsWith",
];

function toCallText(expression: PropertyAccessExpression) {
  const call = expression.getParent();
  if (!call?.isKind(SyntaxKind.CallExpression)) {
    return undefined;
  }

  const name = expression.getName();
  return { name, text: `.${name}(${getArgsText(call)})` };
}

function textOf(calls: { text: string }[]) {
  return calls.map((call) => call.text).join("");
}

function getArgsText(call: CallExpression) {
  return call
    .getArguments()
    .map((arg) => arg.getText())
    .join(", ");
}

function convertNameToTopLevelApiAndWrapInUnion(
  node: NodeToConvert,
  options: ConvertNameOptions & {
    nameToWrap: string;
  },
) {
  const { zodName, oldName, nameToWrap, renames } = options;
  const names = [nameToWrap];

  getCallExpressionsToConvert(node, { oldName: nameToWrap, names }).forEach(
    (callExpression) => {
      getChainPropertyAccessExpressions(callExpression)
        .filter((expression) => names.includes(expression.getName()))
        .forEach((expression) => {
          const parent = expression.getFirstAncestorByKind(
            SyntaxKind.CallExpression,
          );
          if (!parent) {
            return;
          }

          const text = expression.getExpression().getText();

          // Check if the method call has arguments (e.g., .ip({ version: "v4" }))
          const args = parent.getArguments();
          if (args.length > 0) {
            // Try to extract version from the arguments
            const firstArg = args[0];
            if (firstArg?.isKind(SyntaxKind.ObjectLiteralExpression)) {
              const versionProperty = firstArg.getProperties().find((prop) => {
                if (prop.isKind(SyntaxKind.PropertyAssignment)) {
                  const name = prop.getName();
                  return name === "version" || name === '"version"';
                }
                return false;
              });

              if (versionProperty?.isKind(SyntaxKind.PropertyAssignment)) {
                const initializer = versionProperty.getInitializer();
                if (initializer?.isKind(SyntaxKind.StringLiteral)) {
                  const version = initializer.getLiteralValue();
                  if (version === "v4" && nameToWrap === "ip") {
                    parent.replaceWithText(`${text}.ipv4()`);
                    return;
                  } else if (version === "v6" && nameToWrap === "ip") {
                    parent.replaceWithText(`${text}.ipv6()`);
                    return;
                  } else if (version === "v4" && nameToWrap === "cidr") {
                    parent.replaceWithText(`${text}.cidrv4()`);
                    return;
                  } else if (version === "v6" && nameToWrap === "cidr") {
                    parent.replaceWithText(`${text}.cidrv6()`);
                    return;
                  }
                }
              }
            }
          }

          // Default behavior: create union
          // Piping keeps the normalization out of the union members
          if (normalizesBeforeValidating(expression.getExpression())) {
            const members = renames
              .map(({ name }) => `${zodName}.${name}()`)
              .join(", ");
            parent.replaceWithText(
              `${text}.pipe(${zodName}.union([${members}]))`,
            );
            return;
          }

          const unionText = renames
            .map(({ name }) => `${text}.${name}()`)
            .join(", ");
          parent.replaceWithText(`${zodName}.union([${unionText}])`);
        });

      convertNameToTopLevelApi(callExpression, {
        zodName,
        oldName,
        renames,
      });
    },
  );
}

// Walks the direct expression chain (skipping call arguments) so we only
// consider property accesses that are actual chained method calls.
function getChainPropertyAccessExpressions(
  node: Node,
): PropertyAccessExpression[] {
  const result: PropertyAccessExpression[] = [];
  let current: Node = node;
  while (true) {
    if (current.isKind(SyntaxKind.CallExpression)) {
      current = current.getExpression();
    } else if (current.isKind(SyntaxKind.PropertyAccessExpression)) {
      result.push(current);
      current = current.getExpression();
    } else {
      return result;
    }
  }
}

function findPropertyAccessInChain(
  node: Node,
  name: string,
): PropertyAccessExpression | undefined {
  let current: Node = node;
  while (true) {
    if (current.isKind(SyntaxKind.CallExpression)) {
      current = current.getExpression();
    } else if (current.isKind(SyntaxKind.PropertyAccessExpression)) {
      if (current.getName() === name) {
        return current;
      }
      current = current.getExpression();
    } else {
      return undefined;
    }
  }
}

function getCallExpressionsToConvert(
  node: NodeToConvert,
  { oldName, names }: { oldName: string; names: string[] },
) {
  if (!node) {
    return [];
  }

  return (
    getDirectDescendantsOfKind(node, SyntaxKind.PropertyAccessExpression)
      .filter((e) => e.getName() === oldName)
      // Get the full call chain
      .map((expression) =>
        expression.getParentWhile((parent, child) => {
          // Exclude calls that would create a new branch, like `.or()`
          const parentIsChainedPropertyAccessExpression =
            parent.isKind(SyntaxKind.PropertyAccessExpression) &&
            !["or", "and", "pipe"].includes(parent.getName());

          return (
            parentIsChainedPropertyAccessExpression ||
            (parent.isKind(SyntaxKind.CallExpression) &&
              child.getKind() !== parent.getKind())
          );
        }),
      )
      .filter(
        (e): e is CallExpression => !!e?.isKind(SyntaxKind.CallExpression),
      )
      // Only keep the ones with rename candidates in the method chain.
      // A matching name inside a call argument (e.g. `batch.date` in
      // `.safeParse(batch.date)`) is not a chain method and must be ignored.
      .filter((callExpression) =>
        getChainPropertyAccessExpressions(callExpression).some((expression) =>
          names.includes(expression.getName()),
        ),
      )
  );
}
