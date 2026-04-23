const operators = new Set(["+", "-", "*", "/", "pct"]);

type Token = number | string;

export function evaluateExpression(expression: string): number {
  const tokens = tokenize(expression.replace(/×/g, "*").replace(/÷/g, "/"));
  const output: Token[] = [];
  const stack: string[] = [];

  for (const token of tokens) {
    if (typeof token === "number") {
      output.push(token);
      continue;
    }

    if (operators.has(token)) {
      while (
        stack.length &&
        operators.has(stack[stack.length - 1]) &&
        precedence(stack[stack.length - 1]) >= precedence(token)
      ) {
        output.push(stack.pop() as string);
      }
      stack.push(token);
      continue;
    }

    if (token === "(") {
      stack.push(token);
      continue;
    }

    if (token === ")") {
      while (stack.length && stack[stack.length - 1] !== "(") {
        output.push(stack.pop() as string);
      }
      if (stack.pop() !== "(") {
        throw new Error("Mismatched parentheses");
      }
    }
  }

  while (stack.length) {
    const next = stack.pop() as string;
    if (next === "(" || next === ")") throw new Error("Mismatched parentheses");
    output.push(next);
  }

  const values: number[] = [];
  for (const token of output) {
    if (typeof token === "number") {
      values.push(token);
      continue;
    }

    if (token === "pct") {
      const value = values.pop();
      if (value === undefined) throw new Error("Invalid expression");
      values.push(value / 100);
      continue;
    }

    const right = values.pop();
    const left = values.pop();
    if (left === undefined || right === undefined) throw new Error("Invalid expression");
    values.push(applyOperator(left, right, token));
  }

  if (values.length !== 1 || !Number.isFinite(values[0])) {
    throw new Error("Invalid expression");
  }

  return values[0];
}

function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;

  while (index < expression.length) {
    const char = expression[index];

    if (char === " ") {
      index += 1;
      continue;
    }

    const prev = tokens[tokens.length - 1];
    const unaryMinus =
      char === "-" &&
      (tokens.length === 0 || (typeof prev === "string" && (operators.has(prev) || prev === "(")));

    if (/\d|\./.test(char) || unaryMinus) {
      let numberText = unaryMinus ? "-" : "";
      if (unaryMinus) index += 1;

      while (index < expression.length && /[\d.]/.test(expression[index])) {
        numberText += expression[index];
        index += 1;
      }

      const value = Number(numberText);
      if (!Number.isFinite(value)) throw new Error("Invalid number");
      tokens.push(value);
      continue;
    }

    if (char === "%") {
      tokens.push("pct");
      index += 1;
      continue;
    }

    if (operators.has(char) || char === "(" || char === ")") {
      tokens.push(char);
      index += 1;
      continue;
    }

    throw new Error("Unsupported character");
  }

  return tokens;
}

function precedence(operator: string) {
  if (operator === "pct") return 3;
  if (operator === "*" || operator === "/") return 2;
  return 1;
}

function applyOperator(left: number, right: number, operator: string) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      if (right === 0) throw new Error("Cannot divide by zero");
      return left / right;
    default:
      throw new Error("Unknown operator");
  }
}

export function formatCalculatorResult(value: number) {
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(10)));
}
