import asyncHandler from "../middleware/asyncHandler.js";
import Contact from "../models/Contact.js";

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Please provide name, email and message");
  }

  const contact = await Contact.create({ name, email, phone, subject, message });
  res.status(201).json({
    success: true,
    message: "Thank you for reaching out. We'll get back to you soon.",
    data: contact,
  });
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
export const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json({ success: true, count: contacts.length, data: contacts });
});

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private/Admin
export const updateContactStatus = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact message not found");
  }
  contact.status = req.body.status || contact.status;
  const updated = await contact.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact message not found");
  }
  await contact.deleteOne();
  res.json({ success: true, message: "Message deleted" });
});
