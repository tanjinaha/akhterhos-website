// About.tsx
import norskImg from "../assets/norskurs.jpg";
import bengaliImg from "../assets/child.jpg";
import shopImg from "../assets/dress.jpg";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-sky-50 px-6 py-10">
      
      <section className="mx-auto max-w-4xl space-y-10">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-slate-900">
          Om AKHTERHOS
        </h1>

        {/* Intro */}
        <p className="text-center text-slate-700 leading-7">
          AKHTERHOS er et lite firma som jobber med språkopplæring og en enkel nettbutikk.
          Vi ønsker å hjelpe mennesker med å lære språk i et rolig og trygt miljø.
        </p>

        {/* Norsk kurs */}
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-4">
            
            <img
              src={norskImg}
              alt="Norskkurs"
              className="h-32 w-32 object-cover rounded-xl"
            />

            <div>
              <h2 className="font-semibold text-slate-800 mb-1">
                Norskkurs
              </h2>
              <p className="text-sm text-slate-600">
                Vi tilbyr norskkurs for både nybegynnere og viderekomne.
                Du lærer å snakke, skrive og forstå norsk i hverdagen.
                Undervisningen er rolig og tilpasset deg.
              </p>
            </div>

          </div>
        </div>

        {/* Bengali for barn */}
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-4">
            
            <img
              src={bengaliImg}
              alt="Bengali for barn"
              className="h-32 w-32 object-cover rounded-xl"
            />

            <div>
              <h2 className="font-semibold text-slate-800 mb-1">
                Bengali for barn
              </h2>
              <p className="text-sm text-slate-600">
                Vi tilbyr morsmålsopplæring i bengali for barn fra 6 år.
                Barna lærer språk, kultur og identitet på en enkel og inspirerende måte.
              </p>
            </div>

          </div>
        </div>

        {/* Nettbutikk */}
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-4">
            
            <img
              src={shopImg}
              alt="Nettbutikk"
              className="h-32 w-32 object-cover rounded-xl"
            />

            <div>
              <h2 className="font-semibold text-slate-800 mb-1">
                Nettbutikk
              </h2>
              <p className="text-sm text-slate-600">
                Vi tilbyr klær som hijab, kjoler og vesker.
                Produktene er valgt med fokus på kvalitet og enkel stil.
              </p>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}