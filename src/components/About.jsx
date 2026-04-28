export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
      style={{ background: "linear-gradient(160deg, #fef9f0 0%, #fff8ed 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-200 to-orange-300 h-80 md:h-96 flex items-center justify-center shadow-xl">
              <span className="text-[120px] leading-none">👩‍🍳</span>
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur rounded-2xl px-5 py-3 shadow-lg">
                <div className="text-2xl font-serif font-bold text-[#1a0a00]">5+ Years</div>
                <div className="text-amber-700 text-xs uppercase tracking-widest">of Culinary Excellence</div>
              </div>
            </div>
            {/* Decorative cards */}
            <div className="absolute -top-4 -right-4 bg-[#F4A83A] text-[#1a0a00] rounded-2xl px-4 py-3 shadow-lg">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-xs font-semibold">Orders Monthly</div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="text-[#F4A83A] text-sm font-bold tracking-[0.3em] uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a0a00] mt-3 mb-6 leading-tight">
              Cooking from the Heart of Ibadan
            </h2>
            <div className="w-16 h-1 bg-[#F4A83A] rounded-full mb-8" />
            <p className="text-stone-600 text-base leading-relaxed mb-5">
              Chef Lola's Delight was born from a deep love for authentic Nigerian flavours and
              the belief that a well-cooked meal can bring people together. Based in the heart
              of Ibadan, we've been bringing restaurant-quality food to homes, offices, and events
              across Oyo State.
            </p>
            <p className="text-stone-600 text-base leading-relaxed mb-8">
              Every recipe is a tribute to traditional Nigerian cooking — made with the freshest
              ingredients sourced locally and prepared daily. Whether it's a corporate lunch for
              100 or a family dinner for 5, we treat every order with the same care and love.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🌶️", title: "Authentic Recipes", desc: "True to Nigerian tradition" },
                { icon: "📦", title: "Fresh Daily", desc: "No frozen shortcuts" },
                { icon: "💚", title: "Community First", desc: "Proudly Ibadan-based" },
                { icon: "🤝", title: "Trust & Care", desc: "Your satisfaction is our goal" },
              ].map((val) => (
                <div key={val.title} className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-amber-100">
                  <span className="text-2xl">{val.icon}</span>
                  <div>
                    <div className="font-semibold text-[#1a0a00] text-sm">{val.title}</div>
                    <div className="text-stone-400 text-xs mt-0.5">{val.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
