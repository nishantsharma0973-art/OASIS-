import mongoose from "mongoose";
import dotenv from "dotenv";
import Pizza from "../models/Pizza.js";
import Testimonial from "../models/Testimonial.js";

dotenv.config();

const pizzas = [
  {
    name: "Margherita Classico",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800",
    price: 249,
    description: "San Marzano tomato, fresh mozzarella, basil, olive oil.",
    category: "veg",
    rating: 4.7,
    isFeatured: true,
    isBestseller: true,
  },
  {
    name: "Farmhouse Delight",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    price: 329,
    description: "Onion, capsicum, tomato, mushroom, sweet corn.",
    category: "veg",
    rating: 4.5,
    isFeatured: true,
  },
  {
    name: "Peri-Peri Paneer",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800",
    price: 349,
    description: "Spiced paneer, jalapeno, onion, peri-peri drizzle.",
    category: "veg",
    rating: 4.6,
    isBestseller: true,
  },
  {
    name: "Smoky BBQ Chicken",
    image: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=800",
    price: 399,
    description: "Grilled chicken, BBQ sauce, red onion, mozzarella.",
    category: "non-veg",
    rating: 4.8,
    isFeatured: true,
    isBestseller: true,
  },
  {
    name: "Pepperoni Supreme",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
    price: 379,
    description: "Double pepperoni, mozzarella, oregano, chili flakes.",
    category: "non-veg",
    rating: 4.9,
    isFeatured: true,
  },
  {
    name: "Truffle Mushroom Stuffed Crust",
    image: "https://images.unsplash.com/photo-1600628421066-f6bda6a7b976?w=800",
    price: 449,
    description: "Wild mushroom, truffle oil, mozzarella-stuffed crust.",
    category: "specialty",
    rating: 4.9,
    isFeatured: true,
  },
];

const testimonials = [
  {
    name: "Ananya Rao",
    city: "Bengaluru",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    quote: "The build-your-own flow is dangerously easy to use. Piping hot in 28 minutes, every time.",
  },
  {
    name: "Rohit Malhotra",
    city: "Jaipur",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    quote: "Live order tracking actually feels alive. Watched my pizza go from oven to doorstep in real time.",
  },
  {
    name: "Fatima Sheikh",
    city: "Hyderabad",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 4,
    quote: "Stuffed crust truffle pizza is now a monthly ritual. Packaging keeps it crisp, not soggy.",
  },
];

const seed = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing. Add it to server/.env before running the seed script.");
    }

    await mongoose.connect(process.env.MONGO_URI);
    await Pizza.deleteMany();
    await Testimonial.deleteMany();
    await Pizza.insertMany(pizzas);
    await Testimonial.insertMany(testimonials);

    console.log("Seed data inserted successfully.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();
