import Link from 'next/link';
import { Database, Server, Car, Cpu, ArrowRight } from 'lucide-react';

export default function Home() {
  const microservices = [
    { name: 'MS1', databases: ['DB-A'], color: 'from-purple-500 to-violet-600', bgColor: 'bg-purple-500/10', borderColor: 'border-purple-500/30', icon: '01', desc: 'Single database access' },
    { name: 'MS2', databases: ['DB-A', 'DB-B'], color: 'from-cyan-500 to-teal-600', bgColor: 'bg-cyan-500/10', borderColor: 'border-cyan-500/30', icon: '02', desc: 'Dual database access' },
    { name: 'MS3', databases: ['DB-B', 'DB-A'], color: 'from-orange-500 to-amber-600', bgColor: 'bg-orange-500/10', borderColor: 'border-orange-500/30', icon: '03', desc: 'Dual database access' },
  ];

  return (
    <main className="min-h-screen p-8">
      <header className="text-center mb-16 animate-slide-up">
        <div className="inline-flex items-center gap-3 mb-4">
          <Car className="w-10 h-10 text-purple-500" />
          <Cpu className="w-8 h-8 text-cyan-500 animate-pulse-slow" />
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-500 via-cyan-500 to-orange-500 bg-clip-text text-transparent">CAR MICROSERVICE</h1>
        <p className="font-body text-xl text-gray-400">Next.js + SQLite | Multi-Database Architecture</p>
      </header>

      {/* Architecture */}
      <section className="max-w-4xl mx-auto mb-16 animate-slide-up">
        <div className="cyber-card rounded-2xl p-8">
          <h2 className="font-display text-xl text-center mb-8 text-purple-400">SYSTEM ARCHITECTURE</h2>
          <div className="flex flex-col items-center gap-6">
            <div className="w-full max-w-md bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl p-4 border border-purple-500/30 text-center">
              <div className="font-display text-sm text-purple-300">FRONTEND APPLICATION</div>
              <div className="text-gray-400 text-sm mt-1">Next.js App Router</div>
            </div>
            
            <div className="h-8 w-px bg-gradient-to-b from-purple-500 to-transparent relative">
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-purple-500"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 w-full">
              {microservices.map((ms) => (
                <div key={ms.name} className={`${ms.bgColor} ${ms.borderColor} border rounded-lg p-3 text-center min-w-[100px]`}>
                  <div className={`font-display text-sm bg-gradient-to-r ${ms.color} bg-clip-text text-transparent`}>{ms.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{ms.databases.join(' + ')}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md text-center text-xs text-gray-500">
              <div>↓ DB-A</div>
              <div>↓ DB-A + DB-B</div>
              <div>↓ DB-B + DB-A</div>
            </div>

            <div className="flex justify-center gap-8">
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 text-center">
                <Database className="w-6 h-6 mx-auto mb-2 text-cyan-500" />
                <div className="font-display text-sm text-cyan-400">DB-A</div>
                <div className="text-xs text-gray-500 mt-1">MS1, MS2, MS3</div>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 text-center">
                <Database className="w-6 h-6 mx-auto mb-2 text-orange-500" />
                <div className="font-display text-sm text-orange-400">DB-B</div>
                <div className="text-xs text-gray-500 mt-1">MS2, MS3</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Access Matrix */}
      <section className="max-w-4xl mx-auto mb-16">
        <div className="cyber-card rounded-2xl p-6">
          <h2 className="font-display text-lg text-center mb-6 text-gray-300">DATABASE ACCESS MATRIX</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-center">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="p-3 font-display text-sm">Microservice</th>
                  <th className="p-3 font-display text-sm text-cyan-400">DB-A</th>
                  <th className="p-3 font-display text-sm text-orange-400">DB-B</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800"><td className="p-3 text-purple-400 font-display">MS1</td><td className="p-3">✅ R/W</td><td className="p-3">❌</td></tr>
                <tr className="border-b border-gray-800"><td className="p-3 text-cyan-400 font-display">MS2</td><td className="p-3">✅ R/W</td><td className="p-3">✅ R/W</td></tr>
                <tr><td className="p-3 text-orange-400 font-display">MS3</td><td className="p-3">✅ R/W</td><td className="p-3">✅ R/W</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto">
        <h2 className="font-display text-2xl text-center mb-8 text-gray-300">SELECT MICROSERVICE</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {microservices.map((ms, idx) => (
            <Link href={`/${ms.name.toLowerCase()}`} key={ms.name}>
              <div className={`cyber-card rounded-2xl p-8 h-full ${ms.borderColor} hover:border-opacity-100 transition-all group`}>
                <div className={`w-16 h-16 rounded-xl ${ms.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <span className={`font-display text-2xl font-bold bg-gradient-to-r ${ms.color} bg-clip-text text-transparent`}>{ms.icon}</span>
                </div>
                <h3 className={`font-display text-3xl font-bold mb-2 bg-gradient-to-r ${ms.color} bg-clip-text text-transparent`}>{ms.name}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {ms.databases.map(db => (
                    <span key={db} className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-display ${db === 'DB-A' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      <Database className="w-3 h-3" />{db}
                    </span>
                  ))}
                </div>
                <p className="text-gray-400 font-body mb-6">{ms.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Create', 'Read', 'Update', 'Delete', 'Search'].map(f => (
                    <span key={f} className="text-xs font-display px-2 py-1 rounded bg-gray-800/50 text-gray-400">{f}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-gray-500 group-hover:text-gray-300 transition-colors">
                  <span className="font-body text-sm">Enter Dashboard</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center mt-16 py-8 border-t border-gray-800">
        <p className="text-gray-500">Built with <span className="text-purple-500">Next.js 14</span> + <span className="text-cyan-500">SQLite</span> + <span className="text-pink-500">Tailwind CSS</span></p>
      </footer>
    </main>
  );
}
