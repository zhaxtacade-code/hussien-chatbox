export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">HUSSIEN</h1>
            <p className="text-xs text-blue-500">Intelligent Research Chatbox</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-600 font-medium">Research Repository</p>
        </div>
      </div>
    </header>
  )
}
