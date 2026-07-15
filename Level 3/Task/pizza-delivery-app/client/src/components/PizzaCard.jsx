import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function PizzaCard({ pizza, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group bg-white rounded-xl2 shadow-card overflow-hidden flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={pizza.image}
          alt={pizza.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {pizza.isBestseller && (
          <span className="absolute top-3 left-3 bg-secondary text-ink text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow-sm">
            Bestseller
          </span>
        )}
        {pizza.category !== "specialty" && (
          <span
            className={`absolute top-3 right-3 w-3 h-3 rounded-sm border-2 bg-white/90 ${
              pizza.category === "non-veg" ? "border-primary" : "border-success"
            }`}
            aria-label={pizza.category === "non-veg" ? "Contains meat" : "Vegetarian"}
          >
            <span
              className={`block w-1.5 h-1.5 rounded-full m-auto mt-[1px] ${
                pizza.category === "non-veg" ? "bg-primary" : "bg-success"
              }`}
            />
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-base leading-snug">{pizza.name}</h3>
          <span className="text-xs font-semibold text-ink/50 shrink-0 mt-1">★ {pizza.rating}</span>
        </div>
        <p className="mt-1.5 text-sm text-ink/55 leading-relaxed line-clamp-2">{pizza.description}</p>

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-ink/5">
          <span className="font-display font-bold text-lg">₹{pizza.price}</span>
          <button
            onClick={() => toast.success(`${pizza.name} added to cart`)}
            className="text-sm font-semibold bg-ink text-white px-4 py-2 rounded-full hover:bg-primary transition-colors focus-ring"
          >
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
