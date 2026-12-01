import jsep from 'jsep';

// The formula language is jsep's default grammar without `??` and `**`, with
// JavaScript string escapes, and without the syntax checkFormula rejects.
jsep.removeBinaryOp('??');
jsep.removeBinaryOp('**');

const isHex = (c: string): boolean => /^[0-9a-fA-F]$/.test(c);
const isDigit = (c: string): boolean => c >= '0' && c <= '9';
const loneSurrogate = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;

/**
 * A string literal in single or double quotes with the JavaScript escapes
 * \\ \' \" \n \r \t \b \f \v \0 \xHH \uHHHH \u{H...} and line
 * continuations; any other escaped character stands for itself. Octal escapes
 * (\1 .. \9, \0 before a digit), malformed \x and \u escapes and lone
 * surrogates are syntax errors. Replaces jsep's gobbleStringLiteral (which
 * read "\u0041" as "u0041").
 */
function gobbleStringLiteral(this: any): jsep.Literal {
  const expr: string = this.expr;
  const start: number = this.index;
  const quote = expr.charAt(this.index++);
  let str = '';
  let closed = false;
  const hex = (n: number): number => {
    const digits = expr.substr(this.index, n);
    if (digits.length !== n || ![...digits].every(isHex)) {
      this.throwError('Invalid hexadecimal escape sequence');
    }
    this.index += n;
    return parseInt(digits, 16);
  };
  while (this.index < expr.length) {
    let ch = expr.charAt(this.index++);
    if (ch === quote) {
      closed = true;
      break;
    }
    if (ch !== '\\') {
      str += ch;
      continue;
    }
    if (this.index >= expr.length) {
      break;
    }
    ch = expr.charAt(this.index++);
    switch (ch) {
      case 'n':
        str += '\n';
        break;
      case 'r':
        str += '\r';
        break;
      case 't':
        str += '\t';
        break;
      case 'b':
        str += '\b';
        break;
      case 'f':
        str += '\f';
        break;
      case 'v':
        str += '\v';
        break;
      case '0':
        if (isDigit(expr.charAt(this.index))) {
          this.throwError('Octal escape sequences are not allowed');
        }
        str += '\0';
        break;
      case 'x':
        str += String.fromCharCode(hex(2));
        break;
      case 'u': {
        let cp: number;
        if (expr.charAt(this.index) === '{') {
          this.index++;
          const end = expr.indexOf('}', this.index);
          const digits = end < 0 ? '' : expr.substring(this.index, end);
          if (digits === '' || ![...digits].every(isHex)) {
            this.throwError('Invalid Unicode escape sequence');
          }
          cp = parseInt(digits, 16);
          if (cp > 0x10ffff) {
            this.throwError('Undefined Unicode code-point');
          }
          this.index = end + 1;
        } else {
          cp = hex(4);
        }
        str += String.fromCodePoint(cp);
        break;
      }
      case '\r':
        if (expr.charAt(this.index) === '\n') {
          this.index++;
        }
        break;
      case '\n':
      case '\u2028':
      case '\u2029':
        break;
      default:
        if (isDigit(ch)) {
          this.throwError('Octal escape sequences are not allowed');
        }
        str += ch;
    }
  }
  if (!closed) {
    this.throwError('Unclosed quote after "' + str + '"');
  }
  if (loneSurrogate.test(str)) {
    this.throwError('Lone surrogate in string literal');
  }
  return { type: 'Literal', value: str, raw: expr.substring(start, this.index) };
}

/**
 * Arguments of a call (termination ')') or elements of an array (']'),
 * separated by commas. jsep's own version also accepts arguments separated by
 * spaces (`f(a b)`), a juxtaposition the formula language does not have.
 */
function gobbleArguments(this: any, termination: number): Array<jsep.Expression | null> {
  const args: Array<jsep.Expression | null> = [];
  let closed = false;
  let separators = 0;
  while (this.index < this.expr.length) {
    this.gobbleSpaces();
    const ch: number = this.code;
    if (ch === termination) {
      closed = true;
      this.index++;
      if (termination === CPAREN && separators > 0 && separators >= args.length) {
        this.throwError('Unexpected token ' + String.fromCharCode(termination));
      }
      break;
    } else if (ch === COMMA) {
      this.index++;
      separators++;
      if (separators !== args.length) {
        if (termination === CPAREN) {
          this.throwError('Unexpected token ,');
        }
        for (let i = args.length; i < separators; i++) {
          args.push(null);
        }
      }
    } else if (args.length !== separators) {
      this.throwError('Expected comma');
    } else {
      const node = this.gobbleExpression();
      if (!node || node.type === 'Compound') {
        this.throwError('Expected comma');
      }
      args.push(node);
    }
  }
  if (!closed) {
    this.throwError('Expected ' + String.fromCharCode(termination));
  }
  return args;
}

const CPAREN = 41; // )
const COMMA = 44; // ,

(jsep as any).Jsep.prototype.gobbleStringLiteral = gobbleStringLiteral;
(jsep as any).Jsep.prototype.gobbleArguments = gobbleArguments;

/** Identifiers that are JavaScript operators the formula language does not have. */
const UNSUPPORTED_IDENTIFIERS = new Set(['in', 'typeof', 'new', 'void', 'delete']);

/**
 * Rejects what jsep parses but the formula language does not support:
 * several expressions side by side (`a b`, `a; b`, `a, b`), sequences
 * (`(a, b)`) and the operators `in`, `typeof`, `new`, `void`, `delete`. Used
 * as operators these words are juxtapositions (`x in y`, `typeof x`) or
 * calls (`typeof(x)`); they are allowed only as the first segment of a member
 * path, where they name an item (`in.x.value`).
 */
function checkFormula(node: jsep.Expression | null): void {
  if (node === null || node === undefined) {
    return;
  }
  const n = node as any;
  switch (node.type) {
    case 'Compound':
      throw new Error(
        n.body.length === 0 ? 'Empty expression' : 'Expected an operator between expressions'
      );
    case 'SequenceExpression':
      throw new Error('Sequence expressions are not supported');
    case 'Identifier':
      if (UNSUPPORTED_IDENTIFIERS.has(n.name)) {
        throw new Error(`'${n.name as string}' is not supported`);
      }
      return;
    case 'MemberExpression':
      if (n.object.type !== 'Identifier') {
        checkFormula(n.object);
      }
      if (n.computed) {
        checkFormula(n.property);
      }
      return;
    case 'CallExpression':
      checkFormula(n.callee);
      n.arguments.forEach(checkFormula);
      return;
    case 'ArrayExpression':
      n.elements.forEach(checkFormula);
      return;
  }
  for (const key of ['left', 'right', 'argument', 'test', 'consequent', 'alternate']) {
    checkFormula(n[key]);
  }
}

/** Parses a formula (without braces); unsupported syntax is a syntax error. */
function parseFormula(formula: string): jsep.Expression {
  const node = jsep(formula);
  checkFormula(node);
  return node;
}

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

  '==': function (a: any, b: any) {
    return a == b;
  }, // jshint ignore:line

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
 * The member name of a computed access with a string literal (`a["x-y"]`),
 * when it can be a path segment (not empty, no '.'); undefined otherwise.
 */
function literalSegment(node: jsep.Expression): string | undefined {
  if (node.type !== 'Literal') {
    return undefined;
  }
  const value = (node as jsep.Literal).value;
  return typeof value === 'string' && value !== '' && !value.includes('.') ? value : undefined;
}

/**
 * The dotted paths a formula reads, e.g. `a.b.c` for `a.b.c > 1` and for
 * `a.b.c.includes(x)` (the called method itself is not a dependency).
 * Bare identifiers are not dependencies; only member paths name catalog values.
 * A computed access with a string literal continues the path like a dot:
 * `a["x-y"].value` reads `a.x-y.value`.
 *
 * The evaluation depends on the longest prefix of each path that it knows
 * (`s.value` for `s.value.length`), see ExecutionContext.evaluate.
 */
function formulaDependencies(expression: jsep.Expression): string[] {
  const result: string[] = [];
  const memberPath = (node: jsep.Expression): string[] | undefined => {
    if (node.type === 'Identifier') {
      return [(node as jsep.Identifier).name];
    }
    if (node.type === 'MemberExpression') {
      const m = node as jsep.MemberExpression;
      const name = m.computed ? literalSegment(m.property) : (m.property as jsep.Identifier).name;
      if (name === undefined) {
        return undefined;
      }
      const head = memberPath(m.object);
      return head === undefined ? undefined : [...head, name];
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
  parseFormula as parse,
};
