// Display screen: small line = previous expression, big line = current input or result.
function Display({ expression, preview, error }) {
  const text = expression === '' ? '0' : expression
  // Shrink the font when the number gets long so it always fits
  const size = text.length > 14 ? 'text-xl' : text.length > 9 ? 'text-3xl' : 'text-5xl'

  return (
    <div className="bg-slate-900 rounded-xl px-4 py-3 mb-4 text-right overflow-hidden" aria-live="polite">
      <div className="h-6 text-sm text-slate-400 truncate">{preview}</div>
      <div className={`${size} font-bold break-all ${error ? 'text-red-400' : 'text-white'}`}>{text}</div>
    </div>
  )
}

export default Display
