import asyncHandler from "../middleware/asyncHandler.js";
import Category from "../models/Category.js";
import cloudinary from "../config/cloudinary.js";

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
export const getCategories = asyncHandler(async (req, res) => {
  const filter = req.query.all === "true" ? {} : { isActive: true };
  const categories = await Category.find(filter).sort({ name: 1 });
  res.json({ success: true, count: categories.length, data: categories });
});

// @desc    Get single category by slug or id
// @route   GET /api/categories/:idOrSlug
// @access  Public
export const getCategory = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const category = await Category.findOne({
    $or: [{ _id: idOrSlug.match(/^[0-9a-fA-F]{24}$/) ? idOrSlug : null }, { slug: idOrSlug }],
  });

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }
  res.json({ success: true, data: category });
});

// @desc    Create category
// @route   POST /api/categories
// @access  Private/Admin
export const createCategory = asyncHandler(async (req, res) => {
  const { name, description, isActive } = req.body;

  const categoryData = { name, description, isActive };

  if (req.file) {
    categoryData.image = { url: req.file.path, public_id: req.file.filename };
  }

  const category = await Category.create(categoryData);
  res.status(201).json({ success: true, data: category });
});

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  category.name = req.body.name || category.name;
  category.description = req.body.description ?? category.description;
  if (req.body.isActive !== undefined) category.isActive = req.body.isActive;

  if (req.file) {
    if (category.image?.public_id) {
      await cloudinary.uploader.destroy(category.image.public_id).catch(() => {});
    }
    category.image = { url: req.file.path, public_id: req.file.filename };
  }

  const updated = await category.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  if (category.image?.public_id) {
    await cloudinary.uploader.destroy(category.image.public_id).catch(() => {});
  }

  await category.deleteOne();
  res.json({ success: true, message: "Category deleted" });
});
