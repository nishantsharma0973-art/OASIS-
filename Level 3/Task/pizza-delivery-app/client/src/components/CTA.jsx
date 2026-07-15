import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-xl2 bg-ink text-white px-8 py-14 sm:px-16 sm:py-20 text-center"
      >
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary/30 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" aria-hidden="true" />

        <h2 className="relative text-3xl sm:text-4xl font-bold tracking-tight max-w-xl mx-auto">
          Your pizza is six taps away.
        </h2>
        <p className="relative mt-4 text-white/60 max-w-md mx-auto">
          Start with a favourite or build from scratch — either way, it's
          fresh in half an hour.
        </p>
        <a
          href="#featured"
          className="relative inline-block mt-8 bg-primary text-white font-semibold px-8 py-3.5 rounded-full shadow-soft hover:bg-primary-dark hover:-translate-y-0.5 transition-all focus-ring"
        >
          Start Building
        </a>
      </motion.div>
    </section>
  );
}
