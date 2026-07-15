import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["veg", "non-veg", "specialty"],
      default: "veg",
    },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    isFeatured: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Pizza", pizzaSchema);
