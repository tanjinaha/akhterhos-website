// Services.tsx

import norskImg from "../assets/norskurs.jpg";
import bengaliImg from "../assets/child.jpg";

export default function Services() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-sky-50 px-6 py-10">

      <section className="mx-auto max-w-4xl space-y-10">

        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Tjenester
          </h1>
          <p className="text-slate-600 mt-2">
            Norskkurs og morsmålsopplæring i et rolig og trygt miljø
          </p>
        </div>

        {/* Norskkurs */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 items-center">

            <img
              src={norskImg}
              alt="Norskkurs"
              className="h-40 w-40 object-cover rounded-xl"
            />

            <div>
              <h2 className="text-xl font-semibold text-slate-800 mb-2">
                Norskkurs
              </h2>

              <p className="text-slate-600 mb-2">
                Vi tilbyr norskkurs for nybegynnere og viderekomne.
              </p>

              <ul className="text-sm text-slate-600 list-disc ml-5 space-y-1">
                <li>Lære å snakke og forstå norsk</li>
                <li>Skriving og lesing</li>
                <li>Praktisk norsk i hverdagen</li>
                <li>Tilpasset ditt nivå</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bengali */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 items-center">

            <img
              src={bengaliImg}
              alt="Bengali"
              className="h-40 w-40 object-cover rounded-xl"
            />

            <div>
              <h2 className="text-xl font-semibold text-slate-800 mb-2">
                Bengali for barn
              </h2>

              <p className="text-slate-600 mb-2">
                Morsmålsopplæring for barn fra 6 år.
              </p>

              <ul className="text-sm text-slate-600 list-disc ml-5 space-y-1">
                <li>Lære språk på en enkel måte</li>
                <li>Fokus på kultur og identitet</li>
                <li>Trygg og rolig undervisning</li>
                <li>Små grupper</li>
              </ul>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}