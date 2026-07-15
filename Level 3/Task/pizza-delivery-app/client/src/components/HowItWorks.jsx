import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Choose your base", desc: "Thin crust, pan, stuffed and more." },
  { n: "02", title: "Pick a sauce", desc: "Tomato, BBQ, garlic, white or pesto." },
  { n: "03", title: "Layer the cheese", desc: "Mozzarella, cheddar, vegan or a blend." },
  { n: "04", title: "Load up toppings", desc: "Veggies, meats — as much as you want." },
  { n: "05", title: "We fire it fresh", desc: "Stone-baked and boxed within minutes." },
  { n: "06", title: "Track it live", desc: "Kitchen to doorstep, updated in real time." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white/60 border-y border-ink/5 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
            The build, step by step
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Six steps from craving to doorstep.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
              className="relative pl-14"
            >
              <span className="absolute left-0 top-0 font-display font-extrabold text-3xl text-primary/25">
                {step.n}
              </span>
              <h3 className="font-display font-semibold text-lg">{step.title}</h3>
              <p className="mt-1.5 text-sm text-ink/55 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
