import { testimonials } from "../data/data";

export default function Testimonials() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #3d1a00 60%, #2a1000 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#F4A83A] text-sm font-bold tracking-[0.3em] uppercase">
            What People Say
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Our Happy Customers
          </h2>
          <div className="w-16 h-1 bg-[#F4A83A] mx-auto rounded-full" />
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => {
            const initials = t.name
              .split(" ")
              .map((n) => n[0])
              .join("");
            return (
              <div
                key={t.id}
                className="bg-white/5 border border-amber-900/30 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-[#F4A83A] text-sm">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-amber-100/80 text-sm leading-relaxed flex-1 italic mb-6">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-amber-900/30">
                  <div className="w-10 h-10 rounded-full bg-[#F4A83A] flex items-center justify-center text-[#1a0a00] font-bold text-sm">
                    {initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-amber-400/60 text-xs">Verified Customer</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Google Review CTA */}
        <div className="text-center mt-12">
          <p className="text-amber-200/50 text-sm">
            Loved your meal? Leave us a review and make someone else's day!
          </p>
        </div>
      </div>
    </section>
  );
}
