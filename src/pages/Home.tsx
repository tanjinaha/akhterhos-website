// Home.tsx

// Use a calmer background image instead of hero
import bg from "../assets/bookstudy.jpg";

export default function Home() {
  return (
    // Full page, no scrolling
    <main className="relative h-screen overflow-hidden text-slate-900">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />

      {/* Soft white overlay so text is readable */}
      <div className="absolute inset-0 bg-white/50" />

      {/* Main content */}
      <section className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 py-6">
        {/* Welcome section */}
        <div className="mb-6 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
            Velkommen
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-slate-900">
            AKHTERHOS
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-700">
            Et sted der språkopplæring, kultur og nøye utvalgte produkter møtes
            i en rolig og gjennomtenkt helhet.
          </p>
        </div>

        {/* 3 boxes */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* Box 1 */}
          <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-lg backdrop-blur-sm">
            <div className="mb-3 inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              Våre tjenester
            </div>

            <h2 className="mb-3 text-xl font-semibold text-slate-900">
              Språkopplæring
            </h2>

            <p className="text-sm leading-6 text-slate-700">
              Vi tilbyr skreddersydd undervisning i norsk med fokus på
              individuell oppfølging, faglig kvalitet og en rolig
              læringsatmosfære.
            </p>
          </div>

          {/* Box 2 */}
          <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-lg backdrop-blur-sm">
            <div className="mb-3 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Barn fra 6 år
            </div>

            <h2 className="mb-3 text-xl font-semibold text-slate-900">
              Bengali for barn
            </h2>

            <p className="text-sm leading-6 text-slate-700">
              Morsmålsopplæring i bengali med vekt på språk, kultur og identitet
              gjennom strukturert og inspirerende undervisning.
            </p>
          </div>

          {/* Box 3 */}
          <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-lg backdrop-blur-sm">
            <div className="mb-3 inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
              Klær og tilbehør
            </div>

            <h2 className="mb-3 text-xl font-semibold text-slate-900">
              Nettbutikk
            </h2>

            <p className="text-sm leading-6 text-slate-700">
              Et nøye utvalgt sortiment av dameklær, skjerf og vesker, valgt med
              omtanke for kvalitet, funksjonalitet og et tidløst uttrykk.
            </p>
          </div>
        </div>

        {/* Bottom intro box */}
        <div className="mx-auto mt-5 max-w-4xl rounded-3xl border border-white/70 bg-white/80 p-5 text-center shadow-lg backdrop-blur-sm">
          <h2 className="mb-2 text-2xl font-semibold text-slate-900">
            En kort introduksjon
          </h2>

          <p className="text-sm leading-7 text-slate-700">
            AKHTERHOS bygger på en enkel idé: å kombinere læring og
            hverdagsprodukter med kvalitet, omtanke og et rolig uttrykk. Her
            kan du lese mer om hvem vi er, hva vi tilbyr og hvordan vi arbeider
            gjennom menyen øverst.
          </p>
        </div>
      </section>
    </main>
  );
}