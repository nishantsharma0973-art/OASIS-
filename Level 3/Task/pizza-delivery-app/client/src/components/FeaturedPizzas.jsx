import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getFeaturedPizzas } from "../services/api.js";
import PizzaCard from "./PizzaCard.jsx";

const FALLBACK = [
  {
    _id: "fallback-1",
    name: "Margherita Classico",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800",
    price: 249,
    description: "San Marzano tomato, fresh mozzarella, basil, olive oil.",
    category: "veg",
    rating: 4.7,
    isBestseller: true,
  },
  {
    _id: "fallback-2",
    name: "Smoky BBQ Chicken",
    image: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=800",
    price: 399,
    description: "Grilled chicken, BBQ sauce, red onion, mozzarella.",
    category: "non-veg",
    rating: 4.8,
    isBestseller: true,
  },
  {
    _id: "fallback-3",
    name: "Peri-Peri Paneer",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800",
    price: 349,
    description: "Spiced paneer, jalapeno, onion, peri-peri drizzle.",
    category: "veg",
    rating: 4.6,
  },
  {
    _id: "fallback-4",
    name: "Truffle Mushroom Stuffed Crust",
    image: "https://images.unsplash.com/photo-1600628421066-f6bda6a7b976?w=800",
    price: 449,
    description: "Wild mushroom, truffle oil, mozzarella-stuffed crust.",
    category: "specialty",
    rating: 4.9,
  },
];

export default function FeaturedPizzas() {
  const [pizzas, setPizzas] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadFeaturedPizzas = async () => {
      try {
        const response = await getFeaturedPizzas();
        const livePizzas = Array.isArray(response.data?.data) ? response.data.data : [];

        if (!isMounted) return;

        setPizzas(livePizzas.length ? livePizzas : FALLBACK);
        setUsingFallback(!livePizzas.length);
      } catch {
        if (!isMounted) return;

        setPizzas(FALLBACK);
        setUsingFallback(true);
      }
    };

    loadFeaturedPizzas();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="featured" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
            Fresh from the oven
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Today's favourites</h2>
        </div>
        <p className="text-ink/55 max-w-sm text-sm">
          The combinations our kitchen sells out of first — or start from
          scratch with your own build.
        </p>
      </div>

      {usingFallback && (
        <p className="text-xs text-ink/40 mb-6">
          Showing sample menu — connect the API server to load live pizzas.
        </p>
      )}

      {!pizzas ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl2 bg-white shadow-card overflow-hidden animate-pulse">
              <div className="aspect-square bg-ink/10" />
              <div className="p-5 space-y-3">
                <div className="h-4 bg-ink/10 rounded w-3/4" />
                <div className="h-3 bg-ink/10 rounded w-full" />
                <div className="h-3 bg-ink/10 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {pizzas.map((pizza, i) => (
            <PizzaCard key={pizza._id} pizza={pizza} index={i} />
          ))}
        </motion.div>
      )}
    </section>
  );
}
