import { Identifier, Node, ReturnStatement, SyntaxKind } from "ts-morph";
import { getDirectDescendantsOfKind, type ZodNode } from "./zod-node.ts";

export function stripSuperRefineReturnValues(node: ZodNode) {
  const callExpressions = node.isKind(SyntaxKind.CallExpression)
    ? [node, ...getDirectDescendantsOfKind(node, SyntaxKind.CallExpression)]
    : getDirectDescendantsOfKind(node, SyntaxKind.CallExpression);

  callExpressions
    .filter((call) => {
      const expression = call.getExpression();
      if (!expression.isKind(SyntaxKind.PropertyAccessExpression)) {
        return false;
      }
      return expression.getName() === "superRefine";
    })
    .forEach((superRefineCall) => {
      const callback = superRefineCall.getArguments()[0];

      if (
        callback?.isKind(SyntaxKind.ArrowFunction) ||
        callback?.isKind(SyntaxKind.FunctionExpression)
      ) {
        stripReturnValues(callback.getBody());
        return;
      }

      if (callback?.isKind(SyntaxKind.Identifier)) {
        convertNamedCallback(callback);
      }
    });
}

function convertNamedCallback(callback: Identifier) {
  const local = findLocalFunction(callback);
  if (!local) {
    return;
  }

  const body = local.fn.getBody();
  if (body && isOnlyPassedToSuperRefine(local.nameNode)) {
    stripReturnValues(body);
    return;
  }

  // Its return value is used elsewhere, so only the superRefine call may ignore it
  const name = callback.getText();
  callback.replaceWithText(
    local.fn.isAsync()
      ? `async (value, ctx) => {\n  await ${name}(value, ctx);\n}`
      : `(value, ctx) => {\n  ${name}(value, ctx);\n}`,
  );
}

function findLocalFunction(identifier: Identifier) {
  const [declaration] = identifier.getSymbol()?.getDeclarations() ?? [];

  if (declaration?.isKind(SyntaxKind.FunctionDeclaration)) {
    const nameNode = declaration.getNameNode();
    return nameNode && { nameNode, fn: declaration };
  }

  const variable = declaration?.asKind(SyntaxKind.VariableDeclaration);
  const initializer = variable?.getInitializer();
  const nameNode = variable?.getNameNode().asKind(SyntaxKind.Identifier);
  if (
    nameNode &&
    (initializer?.isKind(SyntaxKind.ArrowFunction) ||
      initializer?.isKind(SyntaxKind.FunctionExpression))
  ) {
    return { nameNode, fn: initializer };
  }

  return undefined;
}

function isOnlyPassedToSuperRefine(nameNode: Identifier) {
  return nameNode.findReferencesAsNodes().every((reference) => {
    const call = reference.getParentIfKind(SyntaxKind.CallExpression);
    const callee = call?.getExpression();
    return (
      call?.getArguments().includes(reference) &&
      callee?.isKind(SyntaxKind.PropertyAccessExpression) &&
      callee.getName() === "superRefine"
    );
  });
}

function stripReturnValues(body: Node) {
  getDirectReturnStatements(body).forEach((returnStatement) => {
    const expression = returnStatement.getExpression();
    if (!expression) {
      return;
    }

    const isUndefinedLiteral =
      expression.isKind(SyntaxKind.Identifier) &&
      expression.getText() === "undefined";

    if (!isUndefinedLiteral) {
      // Preserve returned CallExpressions (for potential side-effects)
      if (expression.isKind(SyntaxKind.CallExpression)) {
        const indent = returnStatement.getIndentationText();
        returnStatement.replaceWithText(
          `${expression.getText()};\n${indent}return;`,
        );
      } else {
        returnStatement.replaceWithText("return;");
      }
    }
  });
}

/**
 * Get return statements that are direct children of the given node,
 * excluding those nested within inner functions.
 */
function getDirectReturnStatements(node: Node): ReturnStatement[] {
  const returns: ReturnStatement[] = [];

  for (const child of node.getChildren()) {
    if (child.isKind(SyntaxKind.ReturnStatement)) {
      returns.push(child);
    } else if (
      !child.isKind(SyntaxKind.ArrowFunction) &&
      !child.isKind(SyntaxKind.FunctionExpression) &&
      !child.isKind(SyntaxKind.FunctionDeclaration)
    ) {
      returns.push(...getDirectReturnStatements(child));
    }
  }

  return returns;
}
