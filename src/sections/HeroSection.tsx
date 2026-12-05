import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-20 bg-hero-gradient"
    >
      {/* soft decorative blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-pink-200/40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-rose-100 text-rose-700">
              Fresh • Fast • Local
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
                favourite meals
              </span>{" "}
              delivered hot.
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-lg">
              Chef-crafted dishes from the best kitchens near you — at your
              doorstep in minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="px-7 py-3 rounded-full text-white font-semibold bg-cta-gradient shadow-soft hover:shadow-glow transition"
              >
                Order Now
              </Link>
              <a
                href="#services"
                className="px-7 py-3 rounded-full font-semibold border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
              >
                Explore Menu
              </a>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              <div>
                <p className="font-display text-2xl font-bold text-blue-700">
                  10k+
                </p>
                <p className="text-slate-500">Happy customers</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-rose-600">
                  500+
                </p>
                <p className="text-slate-500">Expert chefs</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-pink-600">
                  30 min
                </p>
                <p className="text-slate-500">Avg delivery</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
                alt="Delicious food"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">
                ⚡
              </span>
              <div>
                <p className="text-xs text-slate-500">Delivered in</p>
                <p className="font-bold text-slate-900">28 mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
