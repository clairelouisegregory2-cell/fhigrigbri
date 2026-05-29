export default function ElarinWebsite() {
  const words = [
    { elarin: "elys", english: "hope" },
    { elarin: "vaelor", english: "courage" },
    { elarin: "moriq", english: "ocean" },
    { elarin: "kyrath", english: "wisdom" },
    { elarin: "ilune", english: "love" },
    { elarin: "nyther", english: "time" },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-indigo-950 opacity-90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <header className="text-center mb-24">
          <div className="inline-block border border-indigo-500/30 rounded-full px-6 py-2 text-sm tracking-[0.4em] uppercase text-indigo-300 mb-8">
            The Language of Becoming
          </div>

          <h1 className="text-7xl md:text-8xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-indigo-200 to-slate-400 bg-clip-text text-transparent">
            Élarin
          </h1>

          <p className="max-w-3xl mx-auto text-xl text-slate-300 leading-relaxed">
            A constructed language of memory, destiny, and symbolic reality.
            Built with layered grammar, sacred speech, recursive word-building,
            and mythic philosophy.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-indigo-300 text-sm uppercase tracking-widest mb-3">
              Core Principle
            </div>
            <h2 className="text-3xl font-bold mb-4">Truth Is Created</h2>
            <p className="text-slate-300 leading-relaxed">
              Élarin believes language shapes reality itself. Repeated words gain
              symbolic gravity and eventually alter perception.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-indigo-300 text-sm uppercase tracking-widest mb-3">
              Writing System
            </div>
            <h2 className="text-3xl font-bold mb-4">Sacred Geometry</h2>
            <p className="text-slate-300 leading-relaxed">
              Circles represent spirit, spirals represent memory, and mirrored
              text changes emotional meaning.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-indigo-300 text-sm uppercase tracking-widest mb-3">
              Civilization
            </div>
            <h2 className="text-3xl font-bold mb-4">Seven Registers</h2>
            <p className="text-slate-300 leading-relaxed">
              The language shifts between royal speech, ritual forms, military
              dialects, poetic variants, and forbidden ancient fragments.
            </p>
          </div>
        </section>

        <section className="mb-28">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-indigo-300 uppercase tracking-[0.3em] text-sm mb-2">
                Dictionary
              </div>
              <h2 className="text-5xl font-black">Core Vocabulary</h2>
            </div>

            <input
              placeholder="Search words..."
              className="bg-white/10 border border-white/10 rounded-2xl px-5 py-3 w-80 outline-none focus:border-indigo-400"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {words.map((word) => (
              <div
                key={word.elarin}
                className="bg-gradient-to-br from-white/5 to-indigo-500/5 border border-white/10 rounded-3xl p-6 hover:border-indigo-400/50 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="text-3xl font-bold mb-2 tracking-wide">
                  {word.elarin}
                </div>
                <div className="text-slate-400 text-lg">{word.english}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-28">
          <div className="text-indigo-300 uppercase tracking-[0.3em] text-sm mb-2 text-center">
            Philosophy
          </div>

          <blockquote className="max-w-4xl mx-auto text-center text-4xl md:text-5xl font-bold leading-tight">
            “Qir nei found. Qir va noren.”
          </blockquote>

          <p className="text-center text-slate-400 text-xl mt-6">
            Truth is not found. Truth is created.
          </p>
        </section>

        <section className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <div className="text-indigo-300 uppercase tracking-[0.3em] text-sm mb-3">
              Language Structure
            </div>

            <h2 className="text-5xl font-black mb-6">
              Recursive Word Construction
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Élarin words evolve through modular symbolic roots. Each root can
              combine into larger metaphysical structures.
            </p>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="font-bold text-2xl mb-2">kyr + va + eth</div>
                <div className="text-slate-400">living destiny</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="font-bold text-2xl mb-2">vael + qir</div>
                <div className="text-slate-400">rising truth</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="font-bold text-2xl mb-2">elun + ar + eth</div>
                <div className="text-slate-400">eternal realm-state</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500/10 to-slate-900 border border-indigo-500/20 rounded-[2rem] p-10 shadow-2xl">
            <div className="text-indigo-300 uppercase tracking-[0.3em] text-sm mb-3">
              Ritual Speech
            </div>

            <div className="space-y-8">
              <div>
                <div className="text-2xl font-bold mb-2">
                  Vaeloris kyrathen elunavar
                </div>
                <div className="text-slate-400">
                  May ascendant wisdom walk the eternal path.
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold mb-2">
                  Nyther va syren ta
                </div>
                <div className="text-slate-400">
                  Time remembers you.
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold mb-2">
                  Qir va sera
                </div>
                <div className="text-slate-400">
                  Truth lives in the heart.
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 pt-10 text-center text-slate-500">
          <div className="text-2xl font-bold text-white mb-2">Élarin</div>
          <p>The language of memory, destiny, and becoming.</p>
        </footer>
      </div>
    </div>
  );
}
