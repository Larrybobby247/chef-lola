import { brandInfo } from "../data/data";

export default function FloatingWhatsApp() {
  const waNumber = brandInfo.contact.phone.replace("+", "");

  return (
    <a
      href={`https://wa.me/${waNumber}?text=Hello! I'd like to place an order.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className="group"
      style={{
        position: "fixed",
        bottom: "28px",
        right: "28px",
        zIndex: 999,
        width: "58px",
        height: "58px",
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "26px",
        boxShadow: "0 8px 24px rgba(37,211,102,.4)",
        textDecoration: "none",
        animation: "wabounce 3s ease-in-out infinite",
        transition: "transform .2s",
      }}
    >
      💬
      {/* Tooltip */}
      <span
        style={{
          position: "absolute",
          right: "68px",
          background: "#0d0500",
          color: "#f5e0b8",
          fontSize: "12px",
          fontWeight: 600,
          padding: "8px 14px",
          borderRadius: "10px",
          whiteSpace: "nowrap",
          opacity: 0,
          pointerEvents: "none",
          transition: "opacity .2s",
          boxShadow: "0 4px 16px rgba(0,0,0,.3)",
        }}
        className="group-hover:opacity-100"
      >
        Order on WhatsApp
      </span>

      <style>{`
        @keyframes wabounce {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.05) translateY(-4px); }
        }
        a[aria-label="Order on WhatsApp"]:hover {
          transform: scale(1.15) !important;
          animation: none !important;
        }
        a[aria-label="Order on WhatsApp"]:hover span {
          opacity: 1;
        }
      `}</style>
    </a>
  );
}
