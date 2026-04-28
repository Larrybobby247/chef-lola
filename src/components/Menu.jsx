import { useState } from "react";
import { products, brandInfo } from "../data/data";

export default function Menu() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all" ? products : products.filter((p) => p.arrival === filter);

  return (
    <section id="menu" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#F4A83A] text-sm font-bold tracking-[0.3em] uppercase">
            Fresh & Delicious
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a0a00] mt-3 mb-4">
            Our Menu
          </h2>
          <div className="w-16 h-1 bg-[#F4A83A] mx-auto rounded-full mb-6" />
          <p className="text-stone-500 max-w-xl mx-auto text-base leading-relaxed">
            Every dish is made fresh to order — no preservatives, no shortcuts,
            just the real taste of Nigerian cuisine.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {[
            { key: "all", label: "All Items" },
            { key: "top", label: "⭐ Top Sellers" },
            { key: "regular", label: "Regular Menu" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                filter === tab.key
                  ? "bg-[#F4A83A] text-[#1a0a00] border-[#F4A83A] shadow-md"
                  : "bg-white text-stone-500 border-stone-200 hover:border-amber-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group bg-[#fef9f0] rounded-2xl overflow-hidden border border-amber-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="relative h-44 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center overflow-hidden">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
                  {product.emoji}
                </span>
                {product.arrival === "top" && (
                  <div className="absolute top-3 right-3 bg-[#F4A83A] text-[#1a0a00] text-xs font-bold px-2.5 py-1 rounded-full">
                    ⭐ Top
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-serif text-base font-bold text-[#1a0a00] mb-1 leading-tight">
                  {product.name}
                </h3>
                <p className="text-stone-400 text-xs mb-3">{product.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#F4A83A] text-lg">{product.price}</span>
                  <a
                    href={`${brandInfo.contact.whatsapp}/${brandInfo.contact.phone.replace("+", "")}?text=Hi! I'd like to order ${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1a0a00] hover:bg-amber-900 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors duration-200"
                  >
                    Order
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <p className="text-stone-500 mb-4 text-sm">
            Don't see what you're looking for? We do custom orders too!
          </p>
          <a
            href={`${brandInfo.contact.whatsapp}/${brandInfo.contact.phone.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#1a0a00] text-amber-300 font-bold px-8 py-4 rounded-full hover:bg-amber-900 transition-colors duration-200"
          >
            💬 Chat with Chef Lola
          </a>
        </div>
      </div>
    </section>
  );
}
