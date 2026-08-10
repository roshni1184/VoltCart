import dotenv from "dotenv";
import connectDB from "./config/db.js";

import User from "./models/User.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    // Clear Existing Data

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    // ==========================
    // Admin User
    // ==========================

    const admin = await User.create({
      name: "VoltCart Admin",
      email: "admin@voltcart.com",
      password: "admin123",
      role: "admin",
    });

    // ==========================
    // Categories
    // create() use karo
    // insertMany() nahi
    // ==========================

    const categories = await Category.create([
      {
        name: "Smartphones",
        description:
          "Latest Android and Apple smartphones from top brands.",
      },

      {
        name: "Laptops",
        description:
          "Gaming, business and everyday laptops.",
      },

      {
        name: "Headphones",
        description:
          "Wireless earbuds, headphones and speakers.",
      },

      {
        name: "Smart Watches",
        description:
          "Fitness bands and premium smartwatches.",
      },

      {
        name: "Accessories",
        description:
          "Chargers, keyboards, mouse, cables and accessories.",
      },

      {
        name: "Gaming",
        description:
          "Gaming consoles, gaming mouse, keyboard and accessories.",
      },

      {
        name: "Televisions",
        description:
          "Smart TVs, OLED TVs and Android TVs.",
      },

      {
        name: "Home Appliances",
        description:
          "Refrigerators, washing machines, air conditioners and more.",
      },
    ]);
        // ==========================
    // Products
    // ==========================

    await Product.create([
      {
        name: "Apple iPhone 16 Pro",
        description:
          "Experience the power of the A18 Pro chip with Apple's latest flagship smartphone.",
        shortDescription: "Apple iPhone 16 Pro 256GB",
        category: categories[0]._id,
        price: 129999,
        discountPrice: 124999,
        sku: "PHONE-001",
        stock: 40,
        minOrderQty: 1,
        images: [],
        features: [
          "A18 Pro Chip",
          "48MP Camera",
          "256GB Storage",
          "5G Support",
        ],
        isFeatured: true,
      },

      {
        name: "Samsung Galaxy S26",
        description:
          "Premium Samsung flagship smartphone with Dynamic AMOLED display.",
        shortDescription: "Samsung Galaxy S26",
        category: categories[0]._id,
        price: 89999,
        discountPrice: 84999,
        sku: "PHONE-002",
        stock: 55,
        minOrderQty: 1,
        images: [],
        features: [
          "Dynamic AMOLED",
          "5000mAh Battery",
          "AI Camera",
        ],
        isFeatured: true,
      },

      {
        name: "MacBook Air M4",
        description:
          "Apple MacBook Air powered by the latest M4 chip.",
        shortDescription: "MacBook Air M4",
        category: categories[1]._id,
        price: 114900,
        sku: "LAPTOP-001",
        stock: 20,
        minOrderQty: 1,
        images: [],
        features: [
          "Apple M4",
          "16GB RAM",
          "512GB SSD",
        ],
        isFeatured: true,
      },

      {
        name: "Dell XPS 15",
        description:
          "Powerful premium Windows laptop for creators and professionals.",
        shortDescription: "Dell XPS 15",
        category: categories[1]._id,
        price: 149999,
        sku: "LAPTOP-002",
        stock: 15,
        minOrderQty: 1,
        images: [],
        features: [
          "Intel Core Ultra",
          "32GB RAM",
          "1TB SSD",
        ],
        isFeatured: true,
      },

      {
        name: "Sony WH-1000XM6",
        description:
          "Industry-leading wireless noise cancelling headphones.",
        shortDescription: "Sony Headphones",
        category: categories[2]._id,
        price: 29999,
        discountPrice: 26999,
        sku: "HEADPHONE-001",
        stock: 80,
        minOrderQty: 1,
        images: [],
        features: [
          "ANC",
          "Bluetooth 5.4",
          "30 Hours Battery",
        ],
        isFeatured: true,
      },

      {
        name: "Apple Watch Series 11",
        description:
          "Premium smartwatch with health tracking and GPS.",
        shortDescription: "Apple Watch",
        category: categories[3]._id,
        price: 45999,
        sku: "WATCH-001",
        stock: 35,
        minOrderQty: 1,
        images: [],
        features: [
          "Always-On Display",
          "ECG",
          "GPS",
        ],
        isFeatured: true,
      },

      {
        name: "Logitech MX Master 3S",
        description:
          "Premium wireless productivity mouse.",
        shortDescription: "Wireless Mouse",
        category: categories[4]._id,
        price: 8999,
        discountPrice: 7999,
        sku: "ACC-001",
        stock: 120,
        minOrderQty: 1,
        images: [],
        features: [
          "USB-C",
          "Silent Clicks",
          "Bluetooth",
        ],
        isFeatured: false,
      },

      {
        name: "PlayStation 5 Slim",
        description:
          "Sony PlayStation 5 Slim gaming console.",
        shortDescription: "PS5 Slim",
        category: categories[5]._id,
        price: 54990,
        sku: "GAME-001",
        stock: 18,
        minOrderQty: 1,
        images: [],
        features: [
          "1TB SSD",
          "4K Gaming",
          "Ray Tracing",
        ],
        isFeatured: true,
      },

      {
        name: "Samsung 55'' 4K Smart TV",
        description:
          "Crystal UHD Smart Television with HDR support.",
        shortDescription: "Samsung Smart TV",
        category: categories[6]._id,
        price: 58999,
        discountPrice: 53999,
        sku: "TV-001",
        stock: 12,
        minOrderQty: 1,
        images: [],
        features: [
          "4K UHD",
          "HDR10+",
          "Smart TV",
        ],
        isFeatured: true,
      },

      {
        name: "LG Front Load Washing Machine",
        description:
          "Fully automatic front load washing machine.",
        shortDescription: "LG Washing Machine",
        category: categories[7]._id,
        price: 42999,
        sku: "HOME-001",
        stock: 15,
        minOrderQty: 1,
        images: [],
        features: [
          "AI Wash",
          "Steam Wash",
          "Inverter Motor",
        ],
        isFeatured: false,
      },
    ]);

    console.log("==================================");
    console.log(" VoltCart Data Imported Successfully");
    console.log("==================================");
    console.log(`Admin Email : ${admin.email}`);
    console.log("Password    : admin123");

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log("VoltCart Data Destroyed!");

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  seedData();
}