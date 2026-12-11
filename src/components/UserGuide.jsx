const operations = [
  { symbol: '+', name: 'Addition', example: '8 + 2 = 10' },
  { symbol: '−', name: 'Subtraction', example: '8 − 2 = 6' },
  { symbol: '×', name: 'Multiplication', example: '8 × 2 = 16' },
  { symbol: '÷', name: 'Division', example: '8 ÷ 2 = 4' },
]

const keys = [
  ['0 – 9, .', 'Type numbers and the decimal point'],
  ['+  −  *  /', 'Add, subtract, multiply, divide'],
  ['Enter or =', 'Show the result'],
  ['Backspace', 'Delete the last character'],
  ['Esc, Delete or C', 'Clear everything'],
]

function UserGuide() {
  return (
    <section className="bg-white rounded-3xl shadow-xl p-5 sm:p-6 w-full max-w-xl mx-auto text-slate-700">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Instructions / User Guide</h2>

      <h3 className="text-lg font-semibold text-slate-900 mb-2">How to use the calculator</h3>
      <ol className="list-decimal list-inside space-y-1 mb-5">
        <li>Click the number buttons (or use your keyboard) to enter a number.</li>
        <li>Click an operator button (+, −, ×, ÷) to choose an operation.</li>
        <li>Enter the second number.</li>
        <li>Click <strong>=</strong> to see the result on the display screen.</li>
        <li>Click <strong>C</strong> to clear, or <strong>⌫</strong> to delete the last digit.</li>
      </ol>

      <h3 className="text-lg font-semibold text-slate-900 mb-2">Supported operations</h3>
      <div className="overflow-x-auto mb-5">
        <table className="w-full text-left border border-slate-200 text-sm sm:text-base">
          <thead className="bg-slate-100 text-slate-900">
            <tr>
              <th className="px-3 py-2">Symbol</th>
              <th className="px-3 py-2">Operation</th>
              <th className="px-3 py-2">Example</th>
            </tr>
          </thead>
          <tbody>
            {operations.map((op) => (
              <tr key={op.name} className="border-t border-slate-200">
                <td className="px-3 py-2 font-bold">{op.symbol}</td>
                <td className="px-3 py-2">{op.name}</td>
                <td className="px-3 py-2">{op.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold text-slate-900 mb-2">Keyboard shortcuts</h3>
      <ul className="space-y-1 mb-5">
        {keys.map(([key, action]) => (
          <li key={key} className="flex flex-wrap gap-x-2">
            <kbd className="bg-slate-100 border border-slate-300 rounded px-2 py-0.5 text-sm font-mono">{key}</kbd>
            <span>{action}</span>
          </li>
        ))}
      </ul>

      <h3 className="text-lg font-semibold text-slate-900 mb-2">Good to know</h3>
      <ul className="list-disc list-inside space-y-1">
        <li>Multiplication and division are done before addition and subtraction.</li>
        <li>Dividing by zero shows the error message "Cannot divide by zero". Press C to continue.</li>
        <li>Results are rounded to remove tiny decimal errors, so 0.1 + 0.2 shows 0.3.</li>
      </ul>
    </section>
  )
}

export default UserGuide
