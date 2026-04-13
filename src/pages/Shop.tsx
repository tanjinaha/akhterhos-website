// Shop.tsx

// Import images from assets
import hijabImg from "../assets/hijab3.jpg";
import bagImg from "../assets/bag.jpg";
import dressImg from "../assets/dress.jpg";

export default function Shop() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-rose-50 px-6 py-10">
      {/* Main container */}
      <section className="mx-auto max-w-5xl space-y-10">
        {/* Top title area */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Nettbutikk</h1>
          <p className="mt-2 text-slate-600">
            Klær og tilbehør med fokus på stil, kvalitet og enkel eleganse
          </p>
        </div>

        {/* Intro box */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-slate-800">
            Om butikken
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            I nettbutikken finner du utvalgte produkter som hijab, vesker og
            kjoler. Vi ønsker å tilby produkter som kombinerer kvalitet,
            funksjonalitet og et pent uttrykk i hverdagen.
          </p>
        </div>

        {/* 3 product cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1">
            <img
              src={hijabImg}
              alt="Hijab"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-slate-800">
                Hijab
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Hijab i ulike stiler og farger, valgt med fokus på komfort,
                kvalitet og et enkelt uttrykk.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1">
            <img
              src={bagImg}
              alt="Veske"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-slate-800">
                Vesker
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Praktiske og stilrene vesker som passer både til hverdagsbruk og
                spesielle anledninger.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1">
            <img
              src={dressImg}
              alt="Kjole"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-slate-800">
                Kjoler
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Kjoler med et tradisjonelt og elegant preg, valgt for deg som
                ønsker både stil og god kvalitet.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-slate-800">
            Vårt fokus
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Vi ønsker å bygge en liten og gjennomtenkt butikk med produkter som
            føles nyttige, fine og enkle å bruke. Målet er å tilby varer som gir
            en god balanse mellom kvalitet, stil og funksjon.
          </p>
        </div>
      </section>
    </main>
  );
}