import express from "express";
import {
  submitQuote,
  getQuotes,
  updateQuoteStatus,
  deleteQuote,
} from "../controllers/quoteController.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.post("/", submitQuote);
router.get("/", protect, admin, getQuotes);
router.put("/:id", protect, admin, updateQuoteStatus);
router.delete("/:id", protect, admin, deleteQuote);

export default router;
