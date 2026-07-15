import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getTestimonials } from "../services/api.js";

const FALLBACK = [
  {
    _id: "t1",
    name: "Ananya Rao",
    city: "Bengaluru",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    quote: "The build-your-own flow is dangerously easy to use. Piping hot in 28 minutes, every time.",
  },
  {
    _id: "t2",
    name: "Rohit Malhotra",
    city: "Jaipur",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    quote: "Live order tracking actually feels alive. Watched my pizza go from oven to doorstep in real time.",
  },
  {
    _id: "t3",
    name: "Fatima Sheikh",
    city: "Hyderabad",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 4,
    quote: "Stuffed crust truffle pizza is now a monthly ritual. Packaging keeps it crisp, not soggy.",
  },
];

export default function Testimonials() {
  const [items, setItems] = useState(FALLBACK);

  useEffect(() => {
    let isMounted = true;

    const loadTestimonials = async () => {
      try {
        const response = await getTestimonials();
        const testimonials = Array.isArray(response.data?.data) ? response.data.data : [];

        if (isMounted && testimonials.length) {
          setItems(testimonials);
        }
      } catch {
        // Keep showing the built-in testimonials when the API is unavailable.
      }
    };

    loadTestimonials();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="bg-white/60 border-y border-ink/5 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">Word on the street</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">40,000+ regulars, and counting.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="bg-bg rounded-xl2 p-6 shadow-card"
            >
              <div className="flex text-secondary text-sm mb-3" aria-label={`${t.rating} out of 5 stars`}>
                {"★".repeat(t.rating)}
                <span className="text-ink/15">{"★".repeat(5 - t.rating)}</span>
              </div>
              <blockquote className="text-sm text-ink/70 leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <div className="text-sm">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-ink/45 text-xs">{t.city}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
