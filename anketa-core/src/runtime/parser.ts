import jsep from 'jsep';

const jespResolverPlugin = {
  name: 'resolve anketa context vars',
  init(jsepInstance: any): void {
    jsepInstance.addIdentifierChar('@');
    jsepInstance.hooks.add(
      'gobble-token',
      function jespResolverPlugin(this: any, env: { node?: jsep.Expression }) {
        if (this.char === '@') {
          // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
          let path = '';
          this.index++;
          while (
            this.index < this.expr.length &&
            (this.char === '.' ||
              (this.char >= 'a' && this.char <= 'z') ||
              (this.char >= 'A' && this.char <= 'Z'))
          ) {
            // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
            path += this.char;
            this.index++;
          }
          const expr: jsep.Identifier = {
            type: 'Identifier',
            name: path,
          };
          env.node = expr;
        }
      }
    );
  },
};

jsep.plugins.register(jespResolverPlugin as jsep.IPlugin);

/**
 * Evaluation code from JSEP project, under MIT License.
 * Copyright (c) 2013 Stephen Oney, http://jsep.from.so/
 */

// Default operator precedence from https://github.com/EricSmekens/jsep/blob/master/src/jsep.js#L55
const DEFAULT_PRECEDENCE = {
  '||': 1,
  '&&': 2,
  '|': 3,
  '^': 4,
  '&': 5,
  '==': 6,
  '!=': 6,
  '===': 6,
  '!==': 6,
  '<': 7,
  '>': 7,
  '<=': 7,
  '>=': 7,
  '<<': 8,
  '>>': 8,
  '>>>': 8,
  '+': 9,
  '-': 9,
  '*': 10,
  '/': 10,
  '%': 10,
} as any;

const binops = {
  '||': function (a: any, b: any) {
    return a || b;
  },
  '&&': function (a: any, b: any) {
    return a && b;
  },
  '|': function (a: any, b: any) {
    return a | b;
  },
  '^': function (a: any, b: any) {
    return a ^ b;
  },
  '&': function (a: any, b: any) {
    return a & b;
  },
  // eslint-disable-next-line eqeqeq
  '==': function (a: any, b: any) {
    return a == b;
  }, // jshint ignore:line
  // eslint-disable-next-line eqeqeq
  '!=': function (a: any, b: any) {
    return a != b;
  }, // jshint ignore:line
  '===': function (a: any, b: any) {
    return a === b;
  },
  '!==': function (a: any, b: any) {
    return a !== b;
  },
  '<': function (a: any, b: any) {
    return a < b;
  },
  '>': function (a: any, b: any) {
    return a > b;
  },
  '<=': function (a: any, b: any) {
    return a <= b;
  },
  '>=': function (a: any, b: any) {
    return a >= b;
  },
  '<<': function (a: any, b: any) {
    return a << b;
  },
  '>>': function (a: any, b: any) {
    return a >> b;
  },
  '>>>': function (a: any, b: any) {
    return a >>> b;
  },
  // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
  '+': function (a: any, b: any) {
    return a + b;
  },
  '-': function (a: any, b: any) {
    return a - b;
  },
  '*': function (a: any, b: any) {
    return a * b;
  },
  '/': function (a: any, b: any) {
    return a / b;
  },
  '%': function (a: any, b: any) {
    return a % b;
  },
} as any;

const unops = {
  '-': function (a: any) {
    return -a;
  },
  '+': function (a: any) {
    return +a;
  },
  '~': function (a: any) {
    return ~a;
  },
  '!': function (a: any) {
    return !a;
  },
} as any;

declare type operand = number | string;
declare type unaryCallback = (a: operand) => operand;
declare type binaryCallback = (a: operand, b: operand) => operand;

type AnyExpression =
  | jsep.ArrayExpression
  | jsep.BinaryExpression
  | jsep.MemberExpression
  | jsep.CallExpression
  | jsep.ConditionalExpression
  | jsep.Identifier
  | jsep.Literal
  | jsep.ThisExpression
  | jsep.UnaryExpression;

function evaluateArray(list: any, context: any): any {
  return list.map(function (v: any) {
    return evaluate(v, context);
  });
}

/**
async function evaluateArrayAsync (list: any, context: any): Promise<any> {
  const res = await Promise.all(list.map((v: any) => evalAsync(v, context)))
  return res
}

async function evaluateMemberAsync (node: jsep.MemberExpression, context: object): Promise<any> {
  const object = await evalAsync(node.object, context)
  let key: string
  if (node.computed) {
    key = await evalAsync(node.property, context)
  } else {
    key = (node.property as jsep.Identifier).name
  }
  if (/^__proto__|prototype|constructor$/.test(key)) {
    throw Error(`Access to member "${key}" disallowed.`)
  }
  return [object, object[key]]
}
*/

function evaluateMember(node: jsep.MemberExpression, context: object): any {
  const object = evaluate(node.object, context);
  let key: string;
  if (node.computed) {
    key = evaluate(node.property, context);
  } else {
    key = (node.property as jsep.Identifier).name;
  }
  if (forbiddenMember.test(`${key}`)) {
    throw Error(`Access to member "${key}" disallowed.`);
  }
  if (object === null || object === undefined) {
    return [object, undefined];
  }
  return [object, object[key]];
}

// Members that lead to the Function constructor or the prototype chain. (The
// former /^__proto__|prototype|constructor$/ was meant the same way but its
// anchors only applied to the first and last alternative.)
const forbiddenMember = /^(?:__.*__|constructor|prototype)$/;

function evaluate(_node: jsep.Expression, context: any): any {
  const node = _node as AnyExpression;

  switch (node.type) {
    case 'ArrayExpression':
      return evaluateArray(node.elements, context);

    case 'BinaryExpression':
      // jsep reports && and || as binary expressions; keep JavaScript's short-circuit
      if (node.operator === '&&') {
        return evaluate(node.left, context) && evaluate(node.right, context);
      }
      if (node.operator === '||') {
        return evaluate(node.left, context) || evaluate(node.right, context);
      }
      return binops[node.operator](evaluate(node.left, context), evaluate(node.right, context));

    case 'CallExpression':
      // eslint-disable-next-line no-case-declarations
      let caller, fn, assign;
      if (node.callee.type === 'MemberExpression') {
        assign = evaluateMember(node.callee as jsep.MemberExpression, context);
        caller = assign[0];
        fn = assign[1];
      } else {
        fn = evaluate(node.callee, context);
      }
      if (typeof fn !== 'function') {
        return undefined;
      }
      return fn.apply(caller, evaluateArray(node.arguments, context));

    case 'ConditionalExpression':
      return evaluate(node.test, context)
        ? evaluate(node.consequent, context)
        : evaluate(node.alternate, context);

    case 'Identifier':
      // only the variables handed in, never inherited members like `constructor`
      return context !== null &&
        typeof context === 'object' &&
        Object.prototype.hasOwnProperty.call(context, node.name)
        ? context[node.name]
        : undefined;

    case 'Literal':
      return node.value;

    /**
    case 'LogicalExpression':
      if (node.operator === '||') {
        return evaluate(node.left, context) || evaluate(node.right, context)
      } else if (node.operator === '&&') {
        return evaluate(node.left, context) && evaluate(node.right, context)
      }
      return binops[node.operator](evaluate(node.left, context), evaluate(node.right, context))
 */
    case 'MemberExpression':
      return evaluateMember(node, context)[1];

    case 'ThisExpression':
      return context;

    case 'UnaryExpression':
      return unops[node.operator](evaluate(node.argument, context));

    default:
      return undefined;
  }
}
/**
async function evalAsync (_node: jsep.Expression, context: object): Promise<any> {
  const node = _node as AnyExpression

  // Brackets used for some case blocks here, to avoid edge cases related to variable hoisting.
  // See: https://stackoverflow.com/questions/57759348/const-and-let-variable-shadowing-in-a-switch-statement
  switch (node.type) {
    case 'ArrayExpression':
      return await evaluateArrayAsync(node.elements, context)

    case 'BinaryExpression': {
      const [left, right] = await Promise.all([
        evalAsync(node.left, context),
        evalAsync(node.right, context)
      ]) as any
      return binops[node.operator](left, right)
    }

    case 'CallExpression': {
      let caller, fn, assign
      if (node.callee.type === 'MemberExpression') {
        assign = await evaluateMemberAsync(node.callee as jsep.MemberExpression, context)
        caller = assign[0]
        fn = assign[1]
      } else {
        fn = await evalAsync(node.callee, context)
      }
      if (typeof fn !== 'function') {
        return undefined
      }
      return await fn.apply(
        caller,
        await evaluateArrayAsync(node.arguments, context)
      )
    }

    case 'ConditionalExpression':
      return (await evalAsync(node.test, context))
        ? await evalAsync(node.consequent, context)
        : await evalAsync(node.alternate, context)

    case 'Identifier':
      return context[node.name]

    case 'Literal':
      return node.value

    case 'LogicalExpression': {
      if (node.operator === '||') {
        return (
          (await evalAsync(node.left, context)) ||
          (await evalAsync(node.right, context))
        )
      } else if (node.operator === '&&') {
        return (
          (await evalAsync(node.left, context)) &&
          (await evalAsync(node.right, context))
        )
      }

      const [left, right] = await Promise.all([
        evalAsync(node.left, context),
        evalAsync(node.right, context)
      ])

      return binops[node.operator](left, right)
    }

    case 'MemberExpression':
      return (await evaluateMemberAsync(node, context))[1]

    case 'ThisExpression':
      return context

    case 'UnaryExpression':
      return unops[node.operator](await evalAsync(node.argument, context))

    default:
      return undefined
  }
}
function compileAsync (expression: string | jsep.Expression): (context: object) => Promise<any> {
  return evalAsync.bind(null, jsep(expression))
}
 */
function compile(expression: string | jsep.Expression): (context: object) => any {
  return evaluate.bind(null, jsep(expression));
}

// Added functions to inject Custom Unary Operators (and override existing ones)
function addUnaryOp(operator: string, _function: unaryCallback): void {
  jsep.addUnaryOp(operator);
  unops[operator] = _function;
}

// Added functions to inject Custom Binary Operators (and override existing ones)
function addBinaryOp(
  operator: string,
  precedenceOrFn: number | binaryCallback,
  _function: binaryCallback
): void {
  if (_function) {
    jsep.addBinaryOp(operator, precedenceOrFn as number);
    binops[operator] = _function;
  } else {
    jsep.addBinaryOp(operator, DEFAULT_PRECEDENCE[operator] || 1);
    binops[operator] = precedenceOrFn;
  }
}

/**
 * The dotted paths a formula reads, e.g. `a.b.c` for `a.b.c > 1` and for
 * `a.b.c.includes(x)` (the called method itself is not a dependency).
 * Bare identifiers are not dependencies; only member paths name catalog values.
 */
function formulaDependencies(expression: jsep.Expression): string[] {
  const result: string[] = [];
  const memberPath = (node: jsep.Expression): string[] | undefined => {
    if (node.type === 'Identifier') {
      return [(node as jsep.Identifier).name];
    }
    if (node.type === 'MemberExpression') {
      const m = node as jsep.MemberExpression;
      if (m.computed) {
        return undefined;
      }
      const head = memberPath(m.object);
      return head === undefined ? undefined : [...head, (m.property as jsep.Identifier).name];
    }
    return undefined;
  };
  const visit = (node: jsep.Expression | null | undefined, isCallee: boolean): void => {
    if (node === null || node === undefined || typeof node !== 'object') {
      return;
    }
    if (node.type === 'MemberExpression') {
      const path = memberPath(node);
      if (path !== undefined) {
        if (isCallee) {
          path.pop();
        }
        if (path.length > 1 || (path.length === 1 && isCallee)) {
          result.push(path.join('.'));
        }
        return;
      }
      const m = node as jsep.MemberExpression;
      visit(m.object, false);
      visit(m.property, false);
      return;
    }
    if (node.type === 'CallExpression') {
      const c = node as jsep.CallExpression;
      visit(c.callee, true);
      c.arguments.forEach((a) => {
        visit(a, false);
      });
      return;
    }
    for (const key of ['left', 'right', 'argument', 'test', 'consequent', 'alternate']) {
      visit((node as any)[key], false);
    }
    for (const key of ['elements', 'body']) {
      const list = (node as any)[key];
      if (Array.isArray(list)) {
        list.forEach((e: jsep.Expression) => {
          visit(e, false);
        });
      }
    }
  };
  visit(expression, false);
  return [...new Set(result)];
}

export {
  formulaDependencies,
  addBinaryOp,
  // compileAsync,
  addUnaryOp,
  // evalAsync,
  compile,
  evaluate,
  jsep as parse,
};
