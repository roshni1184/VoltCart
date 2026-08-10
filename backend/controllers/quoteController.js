import asyncHandler from "../middleware/asyncHandler.js";
import Quote from "../models/Quote.js";

// @desc    Submit bulk quote request
// @route   POST /api/quotes
// @access  Public
export const submitQuote = asyncHandler(async (req, res) => {
  const { name, company, email, phone, category, product, quantity, budget, deadline, message } =
    req.body;

  if (!name || !email || !phone || !quantity) {
    res.status(400);
    throw new Error("Please provide name, email, phone and quantity");
  }

  const quote = await Quote.create({
    name,
    company,
    email,
    phone,
    category,
    product: product || undefined,
    quantity,
    budget,
    deadline,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Your quote request has been received. Our team will contact you shortly.",
    data: quote,
  });
});

// @desc    Get all quote requests
// @route   GET /api/quotes
// @access  Private/Admin
export const getQuotes = asyncHandler(async (req, res) => {
  const quotes = await Quote.find().populate("product", "name").sort({ createdAt: -1 });
  res.json({ success: true, count: quotes.length, data: quotes });
});

// @desc    Update quote status
// @route   PUT /api/quotes/:id
// @access  Private/Admin
export const updateQuoteStatus = asyncHandler(async (req, res) => {
  const quote = await Quote.findById(req.params.id);
  if (!quote) {
    res.status(404);
    throw new Error("Quote request not found");
  }
  quote.status = req.body.status || quote.status;
  const updated = await quote.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete quote request
// @route   DELETE /api/quotes/:id
// @access  Private/Admin
export const deleteQuote = asyncHandler(async (req, res) => {
  const quote = await Quote.findById(req.params.id);
  if (!quote) {
    res.status(404);
    throw new Error("Quote request not found");
  }
  await quote.deleteOne();
  res.json({ success: true, message: "Quote request deleted" });
});
