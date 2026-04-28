import { services, whyChooseUs } from "../data/data";

export default function Services() {
  return (
    <section id="services" className="bg-[#fef9f0] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#F4A83A] text-sm font-bold tracking-[0.3em] uppercase">
            What We Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a0a00] mt-3 mb-4">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-[#F4A83A] mx-auto rounded-full" />
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-3xl p-8 shadow-sm border border-amber-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Background accent */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5 -translate-y-8 translate-x-8"
                style={{ background: "#F4A83A" }}
              />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a0a00] mb-3">
                  {service.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
              <div className="mt-6 pt-6 border-t border-amber-50">
                <a
                  href="#contact"
                  className="text-[#F4A83A] font-semibold text-sm flex items-center gap-1 hover:gap-3 transition-all duration-200"
                >
                  Get a Quote <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-[#1a0a00] rounded-3xl p-10 md:p-14">
          <div className="text-center mb-10">
            <h3 className="font-serif text-3xl font-bold text-white mb-2">
              Why Choose Chef Lola's?
            </h3>
            <p className="text-amber-200/60 text-sm">
              Every plate we deliver is a promise kept.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: `${item.color}22` }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-amber-200/50 text-sm leading-relaxed">
                    {item.id === 1
                      ? "We source locally and prepare daily for maximum flavour."
                      : item.id === 2
                      ? "Our kitchen meets the highest hygiene standards — always."
                      : "We respect your time. Orders delivered as promised."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
