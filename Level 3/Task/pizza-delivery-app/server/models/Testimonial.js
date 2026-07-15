import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    avatar: { type: String, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    quote: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Testimonial", testimonialSchema);
