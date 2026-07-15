import { motion } from "framer-motion";

const pepperoni = [
  { cx: 150, cy: 95, r: 13 },
  { cx: 90, cy: 140, r: 12 },
  { cx: 205, cy: 150, r: 12 },
  { cx: 150, cy: 205, r: 13 },
  { cx: 100, cy: 200, r: 10 },
  { cx: 205, cy: 90, r: 10 },
];

const basil = [
  { cx: 125, cy: 120, rot: 20 },
  { cx: 180, cy: 175, rot: -15 },
  { cx: 120, cy: 180, rot: 45 },
];

const olives = [
  { cx: 150, cy: 150, r: 7 },
  { cx: 175, cy: 110, r: 6 },
  { cx: 115, cy: 165, r: 6 },
];

const steps = [
  { label: "Base", delay: 0.2, pos: "top-2 -left-4 sm:-left-10" },
  { label: "Sauce", delay: 0.9, pos: "top-10 -right-4 sm:-right-12" },
  { label: "Cheese", delay: 1.6, pos: "bottom-16 -left-6 sm:-left-14" },
  { label: "Toppings", delay: 2.3, pos: "bottom-2 -right-2 sm:-right-8" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28 px-6 lg:px-10">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute top-40 -left-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/70 border border-ink/10 text-xs font-semibold tracking-wide uppercase text-primary px-3 py-1.5 rounded-full shadow-sm"
          >
            Six layers. Zero compromise.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.03] font-extrabold tracking-tight text-ink"
          >
            Pizza, engineered
            <br />
            <span className="text-primary">by you.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-lg text-ink/60 leading-relaxed"
          >
            Pick your base, sauce, cheese and toppings. We fire it fresh and
            get it to your door while it's still steaming — tracked live,
            every step of the way.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#featured"
              className="bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-soft hover:bg-primary-dark hover:-translate-y-0.5 transition-all focus-ring"
            >
              Build Your Pizza
            </a>
            <a
              href="#featured"
              className="font-semibold px-7 py-3.5 rounded-full border border-ink/15 hover:bg-white transition-colors focus-ring"
            >
              View Menu
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex items-center gap-8 text-sm"
          >
            <Stat value="28 min" label="avg. delivery" />
            <Stat value="4.8★" label="rated by 40k+" />
            <Stat value="12" label="fresh toppings" />
          </motion.div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]">
            {steps.map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: s.delay, duration: 0.4, ease: "backOut" }}
                className={`absolute ${s.pos} z-20 hidden sm:flex items-center gap-1.5 bg-white text-ink text-xs font-semibold px-3 py-1.5 rounded-full shadow-card animate-float`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                {s.label}
              </motion.div>
            ))}

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-3 z-10">
              <span className="w-2 h-6 rounded-full bg-white/70 animate-steam" style={{ animationDelay: "0s" }} />
              <span className="w-2 h-8 rounded-full bg-white/70 animate-steam" style={{ animationDelay: "0.6s" }} />
              <span className="w-2 h-6 rounded-full bg-white/70 animate-steam" style={{ animationDelay: "1.2s" }} />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
              className="drop-shadow-2xl"
            >
              <svg viewBox="0 0 300 300" className="w-full h-full" role="img" aria-label="Animated pizza assembling from base to toppings">
                <motion.circle
                  cx="150" cy="150" r="140" fill="#F2C879" stroke="#D9A94E" strokeWidth="4"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "backOut" }}
                />
                <motion.circle
                  cx="150" cy="150" r="118" fill="#D6432E"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7, ease: "backOut" }}
                />
                <motion.circle
                  cx="150" cy="150" r="105" fill="#FFD966"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.4, ease: "backOut" }}
                />
                {[...Array(10)].map((_, i) => (
                  <motion.circle
                    key={i}
                    cx={150 + Math.cos((i / 10) * Math.PI * 2) * 60}
                    cy={150 + Math.sin((i / 10) * Math.PI * 2) * 60}
                    r="10"
                    fill="#FFEAA3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ delay: 1.7, duration: 0.4 }}
                  />
                ))}
                {basil.map((b, i) => (
                  <motion.ellipse
                    key={i}
                    cx={b.cx} cy={b.cy} rx="10" ry="6"
                    fill="#3E7D3F"
                    transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2.0 + i * 0.1, duration: 0.35, ease: "backOut" }}
                  />
                ))}
                {olives.map((o, i) => (
                  <motion.circle
                    key={i}
                    cx={o.cx} cy={o.cy} r={o.r}
                    fill="#2C2621"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2.15 + i * 0.1, duration: 0.3, ease: "backOut" }}
                  />
                ))}
                {pepperoni.map((p, i) => (
                  <motion.circle
                    key={i}
                    cx={p.cx} cy={p.cy} r={p.r}
                    fill="#B0342A"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2.3 + i * 0.08, duration: 0.35, ease: "backOut" }}
                  />
                ))}
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display font-bold text-lg text-ink">{value}</p>
      <p className="text-ink/50 text-xs">{label}</p>
    </div>
  );
}
