// Safe expression evaluator (no eval). Supports + − × ÷, decimals and a leading negative sign.
const OPERATORS = ['+', '−', '×', '÷']

export function isOperator(ch) {
  return OPERATORS.includes(ch)
}

// Turn "12+3.5×2" into [12, '+', 3.5, '×', 2]
function tokenize(expression) {
  const tokens = []
  let i = 0
  while (i < expression.length) {
    const ch = expression[i]
    const prev = tokens[tokens.length - 1]
    const isSign = ch === '−' && (prev === undefined || typeof prev === 'string')

    if (/[0-9.]/.test(ch) || isSign) {
      let text = isSign ? '-' : ''
      if (isSign) i++
      while (i < expression.length && /[0-9.]/.test(expression[i])) {
        text += expression[i]
        i++
      }
      tokens.push(parseFloat(text))
    } else {
      tokens.push(ch)
      i++
    }
  }
  return tokens
}

// Returns a number, or null when dividing by zero.
export function evaluate(expression) {
  const tokens = tokenize(expression)

  // Pass 1: × and ÷ first (higher precedence)
  const pass1 = [tokens[0]]
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i]
    const right = tokens[i + 1]
    if (op === '×') {
      pass1[pass1.length - 1] *= right
    } else if (op === '÷') {
      if (right === 0) return null
      pass1[pass1.length - 1] /= right
    } else {
      pass1.push(op, right)
    }
  }

  // Pass 2: + and − from left to right
  let result = pass1[0]
  for (let i = 1; i < pass1.length; i += 2) {
    result = pass1[i] === '+' ? result + pass1[i + 1] : result - pass1[i + 1]
  }
  return result
}

// Remove floating-point noise (0.1 + 0.2 -> 0.3) and trailing zeros.
export function formatNumber(n) {
  if (n === 0) return '0'
  const fixed = n.toFixed(10)
  const trimmed = fixed.includes('.') ? fixed.replace(/\.?0+$/, '') : fixed
  return trimmed === '-0' ? '0' : trimmed
}
