import Button from './Button.jsx'

// All calculator buttons arranged in a 4-column grid.
function Keypad({ onDigit, onDecimal, onOperator, onEquals, onClear, onBackspace }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      <Button label="C" ariaLabel="Clear" variant="action" onClick={onClear} />
      <Button label="⌫" ariaLabel="Backspace" variant="action" onClick={onBackspace} />
      <Button label="÷" ariaLabel="Divide" variant="operator" onClick={() => onOperator('÷')} />
      <Button label="×" ariaLabel="Multiply" variant="operator" onClick={() => onOperator('×')} />

      <Button label="7" onClick={() => onDigit('7')} />
      <Button label="8" onClick={() => onDigit('8')} />
      <Button label="9" onClick={() => onDigit('9')} />
      <Button label="−" ariaLabel="Subtract" variant="operator" onClick={() => onOperator('−')} />

      <Button label="4" onClick={() => onDigit('4')} />
      <Button label="5" onClick={() => onDigit('5')} />
      <Button label="6" onClick={() => onDigit('6')} />
      <Button label="+" ariaLabel="Add" variant="operator" onClick={() => onOperator('+')} />

      <Button label="1" onClick={() => onDigit('1')} />
      <Button label="2" onClick={() => onDigit('2')} />
      <Button label="3" onClick={() => onDigit('3')} />
      <Button label="=" ariaLabel="Equals" variant="equals" className="row-span-2" onClick={onEquals} />

      <Button label="0" className="col-span-2" onClick={() => onDigit('0')} />
      <Button label="." ariaLabel="Decimal point" onClick={onDecimal} />
    </div>
  )
}

export default Keypad
