const TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Regular customer",
    quote:
      "FoodDash saved my weeknights. Food is always hot, always on time. Absolute lifesaver!",
    avatar: "AS",
    tint: "from-blue-500 to-blue-600",
  },
  {
    name: "Priya Verma",
    role: "Food lover",
    quote:
      "The variety is unreal. I discovered three new favourite restaurants in the first month.",
    avatar: "PV",
    tint: "from-rose-500 to-rose-600",
  },
  {
    name: "Rahul Mehta",
    role: "Chef partner",
    quote:
      "Partnering with FoodDash doubled my kitchen orders in 3 months. Their team is fantastic.",
    avatar: "RM",
    tint: "from-pink-500 to-pink-600",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-pink-600">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Loved by thousands
          </h2>
          <p className="mt-4 text-slate-600">
            Real words from real food lovers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-soft transition"
            >
              <svg
                className="w-10 h-10 text-rose-200"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
              <p className="mt-4 text-slate-700 leading-relaxed">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.tint} text-white flex items-center justify-center font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
