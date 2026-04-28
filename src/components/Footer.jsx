import { brandInfo } from "../data/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 px-6"
      style={{ background: "#0d0500" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-amber-900/30">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">👩‍🍳</span>
              <div>
                <div className="font-serif text-lg font-bold text-[#F4A83A]">Chef Lola's</div>
                <div className="text-xs text-amber-200/50 tracking-widest uppercase">Delight</div>
              </div>
            </div>
            <p className="text-amber-200/40 text-xs leading-relaxed mb-4">
              Authentic Nigerian cuisine served with love, freshness, and consistency — straight from Ibadan to your table.
            </p>
            <div className="flex gap-3">
              <a
                href={brandInfo.contact.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-amber-900/30 hover:bg-[#F4A83A]/20 border border-amber-900/40 flex items-center justify-center text-amber-400 hover:text-[#F4A83A] transition-all duration-200"
              >
                📸
              </a>
              <a
                href={`https://wa.me/${brandInfo.contact.phone.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-amber-900/30 hover:bg-[#F4A83A]/20 border border-amber-900/40 flex items-center justify-center text-amber-400 hover:text-[#F4A83A] transition-all duration-200"
              >
                💬
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {["Home", "Services", "Menu", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-amber-200/40 hover:text-[#F4A83A] text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-widest uppercase">
              Contact
            </h4>
            <div className="space-y-3 text-amber-200/40 text-sm">
              <p>📍 {brandInfo.contact.address}</p>
              <p>📞 {brandInfo.contact.phone}</p>
              <p>✉️ {brandInfo.contact.email}</p>
              <p>⏰ {brandInfo.contact.workingDays}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-amber-200/30 text-xs">
            © {year} Chef Lola's Delight. All rights reserved.
          </p>
          <p className="text-amber-200/20 text-xs">
            Made with ❤️ in Ibadan, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
