import { brandInfo } from "../data/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #3d1a00 40%, #5c2d00 70%, #2a1000 100%)" }}
    >
      {/* Decorative background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #F4A83A 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-10 -left-20 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #c0392b 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-5 border-2 border-amber-400"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 border border-amber-400/40"
        />
        {/* Floating food emojis */}
        {["🍛", "🍲", "🥘", "🍹", "🌶️", "🍱"].map((emoji, i) => (
          <span
            key={i}
            className="absolute text-4xl opacity-10 animate-pulse select-none"
            style={{
              top: `${15 + i * 13}%`,
              left: i % 2 === 0 ? `${5 + i * 3}%` : `${80 - i * 5}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-28 pb-20">
        <div className="inline-flex items-center gap-2 bg-amber-900/40 border border-amber-600/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#F4A83A] animate-ping" />
          <span className="text-amber-300 text-sm tracking-widest uppercase font-medium">
            Now Taking Orders — Ibadan & Environs
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          {brandInfo.heroHeading.split(",")[0]},
          <span className="block text-[#F4A83A] mt-1">
            {brandInfo.heroHeading.split(",").slice(1).join(",")}
          </span>
        </h1>

        <p className="text-amber-100/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          {brandInfo.heroDescription}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brandInfo.contact.phone.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#F4A83A] hover:bg-amber-400 text-[#1a0a00] font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-amber-900/40"
          >
            <span>📲</span> Order on WhatsApp
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 border border-amber-500/40 text-amber-200 hover:border-amber-400 hover:text-[#F4A83A] text-base px-8 py-4 rounded-full transition-all duration-200"
          >
            Explore Menu →
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-8 mt-16 flex-wrap">
          {[
            { label: "500+", sub: "Happy Clients" },
            { label: "100%", sub: "Fresh Daily" },
            { label: "5★", sub: "Reviews" },
          ].map((badge) => (
            <div key={badge.label} className="text-center">
              <div className="text-3xl font-serif font-bold text-[#F4A83A]">{badge.label}</div>
              <div className="text-amber-300/60 text-xs uppercase tracking-widest mt-1">{badge.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <span className="text-amber-300 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-amber-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
