import Pizza from "../models/Pizza.js";

const sendPizzaError = (res, error) => {
  console.error("Pizza API error:", error.message);
  res.status(500).json({ success: false, message: "Failed to load pizzas" });
};

export const getFeaturedPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({
      $or: [{ isFeatured: true }, { isBestseller: true }],
    })
      .sort({ createdAt: -1 })
      .limit(8);

    res.status(200).json({ success: true, count: pizzas.length, data: pizzas });
  } catch (error) {
    sendPizzaError(res, error);
  }
};

export const getAllPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: pizzas.length, data: pizzas });
  } catch (error) {
    sendPizzaError(res, error);
  }
};
