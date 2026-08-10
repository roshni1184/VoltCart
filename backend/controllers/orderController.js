// import asyncHandler from "../middleware/asyncHandler.js";
// import Order from "../models/Order.js";
// import Product from "../models/Product.js";

// // @desc    Create new order
// // @route   POST /api/orders
// // @access  Public (guest checkout supported) / Private if logged in
// export const createOrder = asyncHandler(async (req, res) => {
//   const { items, shippingAddress, paymentMethod, notes } = req.body;

//   if (!items || items.length === 0) {
//     res.status(400);
//     throw new Error("No order items provided");
//   }

//   let itemsPrice = 0;
//   const orderItems = [];

//   for (const item of items) {
//     const product = await Product.findById(item.product);
//     if (!product) {
//       res.status(404);
//       throw new Error(`Product not found: ${item.product}`);
//     }
//     const price = product.discountPrice > 0 ? product.discountPrice : product.price;
//     itemsPrice += price * item.quantity;
//     orderItems.push({
//       product: product._id,
//       name: product.name,
//       image: product.images?.[0]?.url || "",
//       price,
//       quantity: item.quantity,
//     });
//   }

//   const shippingPrice = itemsPrice > 5000 ? 0 : 250;
//   const taxPrice = Math.round(itemsPrice * 0.18);
//   const totalAmount = itemsPrice + shippingPrice + taxPrice;

//   const order = await Order.create({
//     user: req.user ? req.user._id : undefined,
//     items: orderItems,
//     shippingAddress,
//     paymentMethod,
//     itemsPrice,
//     shippingPrice,
//     taxPrice,
//     totalAmount,
//     notes,
//   });

//   res.status(201).json({ success: true, data: order });
// });

// // @desc    Get logged-in user's orders
// // @route   GET /api/orders/my
// // @access  Private
// export const getMyOrders = asyncHandler(async (req, res) => {
//   const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
//   res.json({ success: true, count: orders.length, data: orders });
// });

// // @desc    Get single order
// // @route   GET /api/orders/:id
// // @access  Private
// export const getOrder = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id).populate("user", "name email");

//   if (!order) {
//     res.status(404);
//     throw new Error("Order not found");
//   }

//   if (
//     req.user.role !== "admin" &&
//     (!order.user || order.user._id.toString() !== req.user._id.toString())
//   ) {
//     res.status(403);
//     throw new Error("Not authorized to view this order");
//   }

//   res.json({ success: true, data: order });
// });

// // @desc    Get all orders
// // @route   GET /api/orders
// // @access  Private/Admin
// export const getAllOrders = asyncHandler(async (req, res) => {
//   const { status, page = 1, limit = 20 } = req.query;
//   const filter = {};
//   if (status) filter.status = status;

//   const pageNum = Number(page);
//   const limitNum = Number(limit);

//   const total = await Order.countDocuments(filter);
//   const orders = await Order.find(filter)
//     .populate("user", "name email")
//     .sort({ createdAt: -1 })
//     .skip((pageNum - 1) * limitNum)
//     .limit(limitNum);

//   res.json({
//     success: true,
//     count: orders.length,
//     total,
//     page: pageNum,
//     pages: Math.ceil(total / limitNum),
//     data: orders,
//   });
// });

// // @desc    Update order status
// // @route   PUT /api/orders/:id/status
// // @access  Private/Admin
// export const updateOrderStatus = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     res.status(404);
//     throw new Error("Order not found");
//   }

//   order.status = req.body.status || order.status;
//   if (req.body.isPaid !== undefined) {
//     order.isPaid = req.body.isPaid;
//     if (req.body.isPaid) order.paidAt = new Date();
//   }

//   const updated = await order.save();
//   res.json({ success: true, data: updated });
// });

// // @desc    Delete order
// // @route   DELETE /api/orders/:id
// // @access  Private/Admin
// export const deleteOrder = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     res.status(404);
//     throw new Error("Order not found");
//   }

//   await order.deleteOne();
//   res.json({ success: true, message: "Order deleted" });
// });

import asyncHandler from "../middleware/asyncHandler.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ======================================================
// @desc    Create New Order
// @route   POST /api/orders
// @access  Public / Private
// ======================================================

export const createOrder = asyncHandler(async (req, res) => {
  console.log("===== CREATE ORDER =====");
console.log("User:", req.user);
console.log("Body:", req.body);
  const { items, shippingAddress, paymentMethod, notes } = req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error("No order items provided");
  }

  let itemsPrice = 0;
  const orderItems = [];

  for (const item of items) {
    const product = await Product.findById(item.product);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.product}`);
    }

    const price =
      product.discountPrice > 0
        ? product.discountPrice
        : product.price;

    itemsPrice += price * item.quantity;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || "",
      price,
      quantity: item.quantity,
    });
  }

  const shippingPrice = itemsPrice > 5000 ? 0 : 250;
  const taxPrice = Math.round(itemsPrice * 0.18);
  const totalAmount = itemsPrice + shippingPrice + taxPrice;

 try {
  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalAmount,
    notes,
    paymentStatus: "Pending",
    isPaid: false,
  });

  return res.status(201).json({
    success: true,
    data: order,
  });
} catch (err) {
  console.error("ORDER ERROR:", err);

  return res.status(400).json({
    success: false,
    message: err.message,
    errors: err.errors,
  });
}

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: order,
  });
});

// ======================================================
// @desc    Create Razorpay Order
// @route   POST /api/orders/create-razorpay-order
// @access  Public / Private
// ======================================================

export const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.body;

  if (!orderId) {
    res.status(400);
    throw new Error("Order ID is required");
  }

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (order.isPaid) {
    res.status(400);
    throw new Error("Order is already paid");
  }

  const options = {
    amount: Math.round(order.totalAmount * 100),
    currency: "INR",
    receipt: order.orderNumber,
  };

  const razorpayOrder = await razorpay.orders.create(options);

  order.razorpayOrderId = razorpayOrder.id;
  order.paymentStatus = "Pending";

  await order.save();

  res.json({
    success: true,
    order: razorpayOrder,
    key: process.env.RAZORPAY_KEY_ID,
  });
});
import crypto from "crypto";

// ======================================================
// @desc    Verify Razorpay Payment
// @route   POST /api/orders/verify-payment
// @access  Public / Private
// ======================================================

export const verifyPayment = asyncHandler(async (req, res) => {
  const {
    orderId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  if (
    !orderId ||
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature
  ) {
    res.status(400);
    throw new Error("Payment details are missing");
  }

  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (generatedSignature !== razorpay_signature) {
    res.status(400);
    throw new Error("Payment verification failed");
  }

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.paymentStatus = "Paid";
  order.isPaid = true;
  order.paidAt = new Date();

  order.razorpayOrderId = razorpay_order_id;
  order.razorpayPaymentId = razorpay_payment_id;
  order.razorpaySignature = razorpay_signature;

  await order.save();

  res.status(200).json({
    success: true,
    message: "Payment verified successfully",
    data: order,
  });
});

// ======================================================
// @desc    Get Logged-in User Orders
// @route   GET /api/orders/my
// @access  Private
// ======================================================

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    user: req.user._id,
  })
    .sort({ createdAt: -1 })
    .populate("items.product", "name images price");

  res.status(200).json({
    success: true,
    count: orders.length,
    data: orders,
  });
});

// ======================================================
// @desc    Get Single Order
// @route   GET /api/orders/:id
// @access  Private
// ======================================================

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("items.product", "name images price");

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (
    req.user.role !== "admin" &&
    order.user &&
    order.user._id.toString() !== req.user._id.toString()
  ) {
    res.status(403);
    throw new Error("Not authorized to view this order");
  }

  res.status(200).json({
    success: true,
    data: order,
  });
});
// ======================================================
// @desc    Get All Orders
// @route   GET /api/orders
// @access  Private/Admin
// ======================================================

export const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;

  const filter = {};

  if (status) {
    filter.status = status;
  }

  const pageNumber = Number(page);
  const pageSize = Number(limit);

  const totalOrders = await Order.countDocuments(filter);

  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .skip((pageNumber - 1) * pageSize)
    .limit(pageSize);

  res.status(200).json({
    success: true,
    count: orders.length,
    total: totalOrders,
    page: pageNumber,
    pages: Math.ceil(totalOrders / pageSize),
    data: orders,
  });
});

// ======================================================
// @desc    Update Order Status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
// ======================================================

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (status) {
    order.status = status;
  }

  if (paymentStatus) {
    order.paymentStatus = paymentStatus;

    if (paymentStatus === "Paid") {
      order.isPaid = true;
      order.paidAt = new Date();
    }

    if (paymentStatus === "Failed") {
      order.isPaid = false;
      order.paidAt = null;
    }
  }

  const updatedOrder = await order.save();

  res.status(200).json({
    success: true,
    message: "Order updated successfully",
    data: updatedOrder,
  });
});

// ======================================================
// @desc    Delete Order
// @route   DELETE /api/orders/:id
// @access  Private/Admin
// ======================================================

export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  await order.deleteOne();

  res.status(200).json({
    success: true,
    message: "Order deleted successfully",
  });
});