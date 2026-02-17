import type { Move } from '@dragon-dojo/shared'

const SAMPLE_MOVES: Move[] = [
  {
    id: '1',
    name: 'Dragon Fist',
    description: 'A straight punch with full hip rotation. The foundation of everything.',
    style: 'striking',
    difficulty: 'white',
    tags: ['basics', 'striking'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Iron Foot Sweep',
    description: 'A low leg sweep targeting the ankle. Timing is everything.',
    style: 'footwork',
    difficulty: 'yellow',
    tags: ['footwork', 'takedown'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'The Glow',
    description: 'When you can feel it... you\'ll know.',
    style: 'signature',
    difficulty: 'master',
    tags: ['legendary', 'signature'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

const DIFFICULTY_COLORS: Record<string, string> = {
  white: 'bg-gray-100 text-gray-900',
  yellow: 'bg-yellow-400 text-yellow-900',
  green: 'bg-green-500 text-white',
  blue: 'bg-blue-500 text-white',
  red: 'bg-red-600 text-white',
  black: 'bg-gray-900 text-white border border-gray-700',
  master: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <header className="border-b border-gray-800 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight">
            🐉 <span className="text-red-500">Dragon</span> Dojo
          </h1>
          <p className="mt-2 text-gray-400 text-lg">
            Track your moves. Master your craft.{' '}
            <span className="text-yellow-400 italic">Feel the Glow.</span>
          </p>
        </div>
      </header>

      {/* Move Grid */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Move Library</h2>
          <button className="bg-red-600 hover:bg-red-700 transition-colors text-white px-4 py-2 rounded-lg text-sm font-medium">
            + Add Move
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_MOVES.map((move) => (
            <div
              key={move.id}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-red-800 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-lg leading-tight">{move.name}</h3>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ml-2 shrink-0 ${DIFFICULTY_COLORS[move.difficulty]}`}
                >
                  {move.difficulty}
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{move.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {move.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-6 text-center text-gray-600 text-sm">
        Dragon Dojo · Built by the Dojo agents ·{' '}
        <span className="text-yellow-600 italic">&ldquo;Who&apos;s the master?&rdquo;</span>
      </footer>
    </main>
  )
}
