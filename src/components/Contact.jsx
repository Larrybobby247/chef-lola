import { brandInfo } from "../data/data";

export default function Contact() {
  const { contact } = brandInfo;

  const contactItems = [
    {
      icon: "📞",
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone}`,
    },
    {
      icon: "💬",
      label: "WhatsApp",
      value: "Chat with us on WhatsApp",
      href: `https://wa.me/${contact.phone.replace("+", "")}`,
    },
    {
      icon: "📧",
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: "📍",
      label: "Location",
      value: contact.address,
      href: `https://maps.google.com/?q=${encodeURIComponent(contact.address)}`,
    },
    {
      icon: "⏰",
      label: "Working Hours",
      value: contact.workingDays,
      href: null,
    },
    {
      icon: "📸",
      label: "Instagram",
      value: "@cheflolasdelight",
      href: contact.instagram,
    },
  ];

  return (
    <section id="contact" className="bg-[#fef9f0] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#F4A83A] text-sm font-bold tracking-[0.3em] uppercase">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1a0a00] mt-3 mb-4">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-[#F4A83A] mx-auto rounded-full mb-4" />
          <p className="text-stone-500 max-w-md mx-auto text-sm">
            Ready to place an order or have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 border border-amber-100 hover:border-amber-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-[#1a0a00] font-semibold text-sm">{item.label}</span>
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-stone-500 text-xs hover:text-[#F4A83A] transition-colors duration-200 break-all leading-relaxed"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-stone-500 text-xs leading-relaxed">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* CTA Panel */}
          <div className="bg-[#1a0a00] rounded-3xl p-10 text-center">
            <div className="text-6xl mb-6">🍽️</div>
            <h3 className="font-serif text-3xl font-bold text-white mb-3">
              Ready to Order?
            </h3>
            <p className="text-amber-200/60 text-sm mb-8 leading-relaxed">
              The fastest way to place your order is via WhatsApp. We'll confirm your order
              and provide an estimated delivery time immediately.
            </p>

            <a
              href={`https://wa.me/${contact.phone.replace("+", "")}?text=Hello Chef Lola! I'd like to place an order.`}
              target="_blank"
              rel="noreferrer"
              className="block w-full bg-[#25D366] hover:bg-green-400 text-white font-bold py-4 rounded-2xl text-center transition-colors duration-200 mb-4"
            >
              📲 Order on WhatsApp
            </a>

            <a
              href={`tel:${contact.phone}`}
              className="block w-full border border-amber-700/40 text-amber-300 hover:border-amber-400 font-semibold py-4 rounded-2xl text-center transition-colors duration-200"
            >
              📞 Call Us Directly
            </a>

            <p className="text-amber-200/30 text-xs mt-6">{contact.workingDays}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
