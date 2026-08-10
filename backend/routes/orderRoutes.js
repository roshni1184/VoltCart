import express from "express";
import {
  createOrder,
  createRazorpayOrder,
  verifyPayment,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// ========================================
// User Order Routes
// ========================================

// Create Order
router.post("/", protect, createOrder);
// Razorpay Create Order
router.post("/create-razorpay-order", protect, createRazorpayOrder);

// Verify Razorpay Payment
router.post("/verify-payment", protect, verifyPayment);

// Logged-in User Orders
router.get("/my", protect, getMyOrders);

// Single Order
router.get("/:id", protect, getOrder);

// ========================================
// Admin Routes
// ========================================

// All Orders
router.get("/", protect, admin, getAllOrders);

// Update Status
router.put("/:id/status", protect, admin, updateOrderStatus);

// Delete Order
router.delete("/:id", protect, admin, deleteOrder);

export default router;