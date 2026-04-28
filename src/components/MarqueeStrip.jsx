const items = [
  "Fresh Nigerian Cuisine",
  "Ibadan's Favourite Kitchen",
  "Weekly Meal Plans",
  "Bulk & Office Orders",
  "Indoor & Outdoor Catering",
  "Authentic Flavours",
  "Same-Day Delivery",
  "Hygiene Guaranteed",
  "Made with Love",
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="overflow-hidden py-4"
      style={{
        background: "#1a0a00",
        borderTop: "1px solid rgba(244,168,58,.1)",
        borderBottom: "1px solid rgba(244,168,58,.1)",
      }}
    >
      <div
        className="flex gap-12 w-max"
        style={{
          animation: "marquee 28s linear infinite",
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 whitespace-nowrap text-xs uppercase tracking-widest"
            style={{ color: "rgba(245,224,204,.35)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: "#F4A83A" }}
            />
            {item}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
