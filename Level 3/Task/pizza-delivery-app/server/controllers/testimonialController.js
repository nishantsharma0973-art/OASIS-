import Testimonial from "../models/Testimonial.js";

export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 }).limit(6);
    res.status(200).json({ success: true, count: testimonials.length, data: testimonials });
  } catch (error) {
    console.error("Testimonial API error:", error.message);
    res.status(500).json({ success: false, message: "Failed to load testimonials" });
  }
};
