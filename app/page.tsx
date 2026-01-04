import { UniversitySearchChat } from "@/components/university-search-chat"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Research Intelligent Engine
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Deep insights into Leadership Dynamics, Crisis Management Frameworks, and Public Policy through 21 curated
            academic papers.
          </p>
        </div>
        <UniversitySearchChat />
      </main>
      <footer className="border-t border-slate-200 mt-20 py-8 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-500 font-medium">
            &copy; 2026 Hussien Chatbox | Optimal Education Network Repository
          </p>
        </div>
      </footer>
    </div>
  )
}
