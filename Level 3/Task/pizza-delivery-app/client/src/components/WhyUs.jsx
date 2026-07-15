import { motion } from "framer-motion";

const features = [
  {
    title: "28-minute promise",
    desc: "Kitchen-to-door tracked in real time, or your next order is on us.",
    icon: (
      <path d="M12 7v5l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: "Ingredients you can see",
    desc: "Every base, sauce and topping is listed — no mystery blends.",
    icon: <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7S3.732 16.057 2.458 12z" />,
  },
  {
    title: "Secure payments",
    desc: "Razorpay-backed checkout with saved cards and UPI.",
    icon: <path d="M3 10h18M7 15h1m4 0h1M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />,
  },
  {
    title: "Rewards that add up",
    desc: "Every order earns credit toward your next build.",
    icon: <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 10v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
];

export default function WhyUs() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <div className="mb-14 max-w-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">Why Crust &amp; Co.</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Built for people who are picky about pizza.</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="bg-white rounded-xl2 p-6 shadow-card"
          >
            <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center mb-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.8" className="w-5 h-5">
                {f.icon}
              </svg>
            </div>
            <h3 className="font-display font-semibold text-base">{f.title}</h3>
            <p className="mt-1.5 text-sm text-ink/55 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
