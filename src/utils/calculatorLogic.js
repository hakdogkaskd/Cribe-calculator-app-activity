import { evaluate, formatNumber, isOperator } from './calculate.js'

// Calculator state shape:
// { expression: string, preview: string, error: boolean, justEvaluated: boolean }
export const initialState = {
  expression: '',
  preview: '',
  error: false,
  justEvaluated: false,
}

const lastNumber = (expression) => expression.match(/[0-9.]*$/)[0]

export function inputDigit(state, digit) {
  if (state.error || state.justEvaluated) {
    return { ...initialState, expression: digit }
  }
  // Avoid numbers like "007": a lone 0 gets replaced by the new digit
  if (lastNumber(state.expression) === '0') {
    return { ...state, expression: state.expression.slice(0, -1) + digit }
  }
  return { ...state, expression: state.expression + digit }
}

export function inputDecimal(state) {
  if (state.error || state.justEvaluated) {
    return { ...initialState, expression: '0.' }
  }
  const current = lastNumber(state.expression)
  if (current.includes('.')) return state
  return { ...state, expression: state.expression + (current === '' ? '0.' : '.') }
}

export function inputOperator(state, op) {
  if (state.error) return state
  let { expression } = state
  if (state.justEvaluated) {
    state = { ...state, preview: '', justEvaluated: false }
  }
  if (expression === '') {
    // Only a minus sign is allowed at the very start (negative number)
    return op === '−' ? { ...state, expression: '−' } : state
  }
  if (expression === '−') return state
  const last = expression[expression.length - 1]
  if (isOperator(last)) {
    // Replace the previous operator instead of stacking two
    return { ...state, expression: expression.slice(0, -1) + op }
  }
  return { ...state, expression: expression + op }
}

export function backspace(state) {
  if (state.error || state.justEvaluated) return initialState
  return { ...state, expression: state.expression.slice(0, -1) }
}

export function clearAll() {
  return initialState
}

export function equals(state) {
  if (state.error || state.justEvaluated || state.expression === '') return state
  let expression = state.expression
  if (isOperator(expression[expression.length - 1])) expression = expression.slice(0, -1)
  if (expression === '' || expression === '−') return state

  const result = evaluate(expression)
  if (result === null) {
    return { expression: 'Cannot divide by zero', preview: `${expression} =`, error: true, justEvaluated: false }
  }
  if (!Number.isFinite(result) || Math.abs(result) >= 1e15) {
    return { expression: 'Result too large', preview: `${expression} =`, error: true, justEvaluated: false }
  }
  return { expression: formatNumber(result).replace('-', '\u2212'), preview: `${expression} =`, error: false, justEvaluated: true }
}
