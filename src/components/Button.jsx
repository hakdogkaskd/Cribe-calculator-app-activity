// A single calculator button. "variant" decides the colour, "className" adds layout (e.g. col-span-2).
const variants = {
  number: 'bg-slate-700 hover:bg-slate-600 text-white',
  operator: 'bg-amber-500 hover:bg-amber-400 text-white',
  action: 'bg-slate-500 hover:bg-slate-400 text-white',
  equals: 'bg-emerald-500 hover:bg-emerald-400 text-white',
}

function Button({ label, onClick, variant = 'number', className = '', ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={`${variants[variant]} ${className} rounded-xl text-xl sm:text-2xl font-semibold py-4 shadow-md transition duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
    >
      {label}
    </button>
  )
}

export default Button
