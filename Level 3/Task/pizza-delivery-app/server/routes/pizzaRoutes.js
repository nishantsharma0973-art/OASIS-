import express from "express";
import { getFeaturedPizzas, getAllPizzas } from "../controllers/pizzaController.js";

const router = express.Router();

router.get("/featured", getFeaturedPizzas);
router.get("/", getAllPizzas);

export default router;
