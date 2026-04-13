// Import the contact background image
import kontact from "../assets/kontact.jpg";

// Contact page
function Contact() {
  return (
    // Outer section with spacing
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-8">
      {/* Contact card with background image */}
      <div
        className="w-full max-w-4xl min-h-[500px] rounded-3xl overflow-hidden shadow-xl bg-cover bg-center relative"
        style={{ backgroundImage: `url(${kontact})` }}
      >
        {/* Dark overlay so text is easier to read */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text content on top of image */}
        <div className="relative z-10 flex items-center justify-center min-h-[500px] p-8">
          <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-8 max-w-lg text-center shadow-md">
            {/* Page title */}
            <h1 className="text-3xl font-bold text-slate-900">Kontakt</h1>

            {/* Name */}
            <p className="mt-4 text-lg text-slate-700 font-medium">
              Musammat Hasnaheina Akhter
            </p>

            {/* Small subtitle */}
            <p className="mt-2 text-slate-600">
              Ta gjerne kontakt for spørsmål om kurs og undervisning.
            </p>

            {/* Email link */}
            <a
              href="mailto:mha@akhterhose.no"
              className="inline-block mt-6 rounded-full bg-emerald-700 px-6 py-3 text-white font-medium hover:bg-emerald-800 transition"
            >
              Send e-post
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;