import Calculator from './components/Calculator.jsx'
import UserGuide from './components/UserGuide.jsx'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 flex flex-col">
      <header className="text-center px-4 pt-8 pb-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">React Calculator</h1>
        <p className="text-slate-300 mt-1">DCIT 26 &ndash; Laboratory 1 &middot; Built with React and Tailwind CSS</p>
      </header>

      <main className="flex-1 px-4 py-6 grid gap-8 lg:grid-cols-2 lg:items-start max-w-6xl w-full mx-auto">
        <Calculator />
        <UserGuide />
      </main>

      <footer className="text-center text-slate-400 text-sm py-4">
        Cavite State University &ndash; Tanza Campus &middot; Department of Information Technology
      </footer>
    </div>
  )
}

export default App
