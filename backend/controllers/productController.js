import asyncHandler from "../middleware/asyncHandler.js";
import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";

// @desc    Get all products (search, filter, paginate)
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const {
    keyword,
    category,
    minPrice,
    maxPrice,
    featured,
    page = 1,
    limit = 12,
    sort = "-createdAt",
    all,
  } = req.query;

  const filter = {};
  if (all !== "true") filter.isActive = true;
  if (keyword) filter.$text = { $search: keyword };
  if (category) filter.category = category;
  if (featured === "true") filter.isFeatured = true;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const pageNum = Number(page);
  const limitNum = Number(limit);

  const total = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .populate("category", "name slug")
    .sort(sort)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  res.json({
    success: true,
    count: products.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: products,
  });
});

// @desc    Get single product by slug or id
// @route   GET /api/products/:idOrSlug
// @access  Public
export const getProduct = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/)
    ? { _id: idOrSlug }
    : { slug: idOrSlug };

  const product = await Product.findOne(query).populate("category", "name slug");

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json({ success: true, data: product });
});

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    shortDescription,
    category,
    price,
    discountPrice,
    sku,
    stock,
    minOrderQty,
    features,
    specifications,
    isFeatured,
    isActive,
  } = req.body;

  const images = (req.files || []).map((file) => ({
    url: file.path,
    public_id: file.filename,
  }));

  const product = await Product.create({
    name,
    description,
    shortDescription,
    category,
    price,
    discountPrice,
    sku,
    stock,
    minOrderQty,
    features: features ? JSON.parse(features) : [],
    specifications: specifications ? JSON.parse(specifications) : {},
    isFeatured: isFeatured === "true" || isFeatured === true,
    isActive: isActive !== "false",
    images,
  });

  res.status(201).json({ success: true, data: product });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const fields = [
    "name",
    "description",
    "shortDescription",
    "category",
    "price",
    "discountPrice",
    "sku",
    "stock",
    "minOrderQty",
  ];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) product[field] = req.body[field];
  });

  if (req.body.features) product.features = JSON.parse(req.body.features);
  if (req.body.specifications)
    product.specifications = JSON.parse(req.body.specifications);
  if (req.body.isFeatured !== undefined)
    product.isFeatured = req.body.isFeatured === "true" || req.body.isFeatured === true;
  if (req.body.isActive !== undefined)
    product.isActive = req.body.isActive === "true" || req.body.isActive === true;

  // Append new images if uploaded
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map((file) => ({
      url: file.path,
      public_id: file.filename,
    }));
    product.images = [...product.images, ...newImages];
  }

  // Remove specific images if requested
  if (req.body.removeImageIds) {
    const removeIds = JSON.parse(req.body.removeImageIds);
    for (const publicId of removeIds) {
      await cloudinary.uploader.destroy(publicId).catch(() => {});
    }
    product.images = product.images.filter(
      (img) => !removeIds.includes(img.public_id)
    );
  }

  const updated = await product.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  for (const img of product.images) {
    await cloudinary.uploader.destroy(img.public_id).catch(() => {});
  }

  await product.deleteOne();
  res.json({ success: true, message: "Product deleted" });
});
