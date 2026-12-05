const SERVICES = [
  {
    title: "Express Delivery",
    description: "Hot food at your door in 30 minutes or less — guaranteed.",
    icon: "🛵",
    tint: "bg-blue-50 text-blue-600",
  },
  {
    title: "Chef-Crafted Menus",
    description: "Hand-picked recipes from expert chefs across the city.",
    icon: "👨‍🍳",
    tint: "bg-rose-50 text-rose-600",
  },
  {
    title: "Live Order Tracking",
    description: "Watch your order every step of the way in real time.",
    icon: "📍",
    tint: "bg-pink-50 text-pink-600",
  },
  {
    title: "Secure Payments",
    description: "UPI, card, or wallet — pay the way that works for you.",
    icon: "🔒",
    tint: "bg-blue-50 text-blue-600",
  },
  {
    title: "Custom Meal Plans",
    description: "Weekly or monthly plans tailored to your taste & diet.",
    icon: "📅",
    tint: "bg-rose-50 text-rose-600",
  },
  {
    title: "24/7 Support",
    description: "Real humans, ready to help whenever you need us.",
    icon: "💬",
    tint: "bg-pink-50 text-pink-600",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Everything you need, on demand
          </h2>
          <p className="mt-4 text-slate-600">
            From fast delivery to custom meal plans — we've built the tools to
            make food effortless.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-soft border border-slate-100 hover:border-transparent transition-all hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${s.tint} group-hover:scale-110 transition-transform`}
              >
                {s.icon}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
