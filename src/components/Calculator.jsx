import { useState, useEffect } from 'react'
import Display from './Display.jsx'
import Keypad from './Keypad.jsx'
import {
  initialState,
  inputDigit,
  inputDecimal,
  inputOperator,
  backspace,
  clearAll,
  equals,
} from '../utils/calculatorLogic.js'

function Calculator() {
  // React state: everything the display needs lives in one object
  const [calc, setCalc] = useState(initialState)

  // Event handlers: each button click updates the state
  const handleDigit = (d) => setCalc((prev) => inputDigit(prev, d))
  const handleDecimal = () => setCalc((prev) => inputDecimal(prev))
  const handleOperator = (op) => setCalc((prev) => inputOperator(prev, op))
  const handleEquals = () => setCalc((prev) => equals(prev))
  const handleClear = () => setCalc(clearAll())
  const handleBackspace = () => setCalc((prev) => backspace(prev))

  // Keyboard support
  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key
      if (/^[0-9]$/.test(key)) handleDigit(key)
      else if (key === '.') handleDecimal()
      else if (key === '+') handleOperator('+')
      else if (key === '-') handleOperator('−')
      else if (key === '*' || key.toLowerCase() === 'x') handleOperator('×')
      else if (key === '/') {
        e.preventDefault() // stop the browser's quick-find shortcut
        handleOperator('÷')
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault() // stop Enter from re-clicking a focused button
        handleEquals()
      } else if (key === 'Backspace') handleBackspace()
      else if (key === 'Escape' || key === 'Delete' || key.toLowerCase() === 'c') handleClear()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section className="bg-slate-800 rounded-3xl shadow-2xl p-5 sm:p-6 w-full max-w-sm mx-auto">
      <h2 className="text-lg font-semibold text-slate-200 mb-3">Calculator</h2>
      <Display expression={calc.expression} preview={calc.preview} error={calc.error} />
      <Keypad
        onDigit={handleDigit}
        onDecimal={handleDecimal}
        onOperator={handleOperator}
        onEquals={handleEquals}
        onClear={handleClear}
        onBackspace={handleBackspace}
      />
    </section>
  )
}

export default Calculator
