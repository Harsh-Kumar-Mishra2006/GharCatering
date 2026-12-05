export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
              alt="Our kitchen"
              className="rounded-3xl shadow-xl w-full h-[440px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl bg-cta-gradient text-white p-5 shadow-xl flex flex-col justify-center">
              <p className="font-display text-3xl font-extrabold">12+</p>
              <p className="text-xs opacity-90">Years of flavour</p>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-rose-600">
              About Us
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Where every meal feels like{" "}
              <span className="text-blue-600">home</span>
            </h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              FoodDash was born from a simple idea — great food shouldn't have
              to be a luxury. We partner with local chefs and kitchens to bring
              you dishes cooked with heart, using fresh ingredients sourced
              daily.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              From the sizzle of the pan to the knock on your door — we obsess
              over every step so you don't have to.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                "Locally sourced ingredients",
                "Chef-curated menus",
                "Hygiene-certified kitchens",
                "Free delivery over ₹299",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
