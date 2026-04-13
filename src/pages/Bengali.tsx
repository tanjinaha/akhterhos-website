import bornoBg from "../assets/borno.jpg";

export default function Bengali() {
    return (
        <section
            className="relative min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bornoBg})` }}
        >
            {/* Lys overlay – så alfabet fortsatt synes */}
            {/* Lys gradient: venstre side lys, høyre side klar */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent"></div>

            {/* Flytter innhold til høyre */}
            <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-6 py-12 md:px-10 md:py-16 flex items-center justify-start">

                {/* Høy og smal kort på høyre side */}
                <div className="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-md shadow-2xl p-8 md:p-10">

                    {/* Liten label */}
                    <p className="text-xs font-semibold uppercase tracking-widest text-pink-600 mb-3">
                        Bengali for barn
                    </p>

                    {/* Mindre og ren heading */}
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug mb-5">
                        Lær bengali på en enkel og trygg måte
                    </h1>

                    {/* Kort og ryddig tekst */}
                    <p className="text-base text-slate-600 leading-7 mb-8">
                        Et rolig og vennlig kurs for barn som ønsker å lære bengali.
                        Vi jobber med bokstaver, ord og uttale på en enkel måte.
                    </p>

                    {/* Vertikale bokser */}
                    <div className="flex flex-col gap-5">

                        {/* Boks 1 */}
                        <div className="rounded-2xl bg-pink-50 p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-slate-800 mb-1">
                                Enkle leksjoner
                            </h2>
                            <p className="text-sm text-slate-600">
                                Små steg som gjør det lett å lære.
                            </p>
                        </div>

                        {/* Boks 2 */}
                        <div className="rounded-2xl bg-rose-50 p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-slate-800 mb-1">
                                Trygg undervisning
                            </h2>
                            <p className="text-sm text-slate-600">
                                Rolig læring som gir mestring og glede.
                            </p>
                        </div>

                        {/* Boks 3 */}
                        <div className="rounded-2xl bg-orange-50 p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-slate-800 mb-1">
                                Språk og tilhørighet
                            </h2>
                            <p className="text-sm text-slate-600">
                                Bevar språk og kultur på en naturlig måte.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}