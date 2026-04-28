import { useState, useEffect } from "react";
import { brandInfo } from "../data/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "Services", "Menu", "About", "Contact"];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#F4A83A] text-[#1a0a00] text-center py-2.5 px-4 text-xs font-semibold tracking-wide">
        🎉 Free delivery on bulk orders over ₦50,000
        <span className="opacity-50 mx-2">•</span>
        Now accepting weekly meal plan subscriptions
        <span className="opacity-50 mx-2">•</span>
        Call: {brandInfo.contact.phone}
      </div>

      <nav
        className={`sticky top-0 z-50 h-16 flex items-center justify-between px-8 md:px-10 transition-all duration-300 ${
          scrolled ? "bg-[#1a0a00]/98 backdrop-blur-md shadow-2xl" : "bg-[#1a0a00]"
        }`}
        style={{ borderBottom: "1px solid rgba(244,168,58,0.08)" }}
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 no-underline">
          <span className="text-[26px]">👩‍🍳</span>
          <div>
            <div className="font-serif text-[18px] font-bold text-[#F4A83A] leading-tight">
              Chef Lola's
            </div>
            <div className="text-[9px] text-amber-200/20 tracking-[.25em] uppercase mt-0.5">
              Delight
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-amber-100/50 hover:text-[#F4A83A] text-[12px] no-underline uppercase tracking-[.1em] transition-colors duration-200 relative pb-1 group"
                style={{ position: "relative" }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={`https://wa.me/${brandInfo.contact.phone.replace("+", "")}?text=Hello! I want to place an order.`}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-[#F4A83A] hover:bg-amber-400 text-[#1a0a00] text-[12px] font-bold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 no-underline"
        >
          📲 Order Now
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1.5 cursor-pointer bg-transparent border-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-[1.5px] bg-amber-100 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <div className={`w-6 h-[1.5px] bg-amber-100 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-[1.5px] bg-amber-100 transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden absolute top-16 left-0 right-0 bg-[#0d0500] overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 py-4" : "max-h-0"
          }`}
          style={{ zIndex: 200 }}
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block px-8 py-3 text-amber-100/50 hover:text-[#F4A83A] text-sm border-b border-amber-900/20 no-underline transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href={`https://wa.me/${brandInfo.contact.phone.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="block mx-8 mt-4 bg-[#F4A83A] text-[#1a0a00] font-bold text-center py-3 rounded-full no-underline"
          >
            📲 Order on WhatsApp
          </a>
        </div>
      </nav>
    </>
  );
}
