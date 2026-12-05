const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
    span: "",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-20 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-rose-600">
            Gallery
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            A feast for the eyes
          </h2>
          <p className="mt-4 text-slate-600">
            A little taste of what's waiting for you.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px]">
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl group ${img.span}`}
            >
              <img
                src={img.src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
