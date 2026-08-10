// import mongoose from "mongoose";

// const orderItemSchema = new mongoose.Schema(
//   {
//     product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//     name: { type: String, required: true },
//     image: { type: String },
//     price: { type: Number, required: true },
//     quantity: { type: Number, required: true, min: 1 },
//   },
//   { _id: false }
// );

// const orderSchema = new mongoose.Schema(
//   {
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//     orderNumber: { type: String, unique: true },
//     items: [orderItemSchema],
//     shippingAddress: {
//       fullName: { type: String, required: true },
//       email: { type: String, required: true },
//       phone: { type: String, required: true },
//       company: String,
//       address: { type: String, required: true },
//       city: { type: String, required: true },
//       state: { type: String, required: true },
//       zip: { type: String, required: true },
//       country: { type: String, required: true, default: "India" },
//     },
//     paymentMethod: {
//       type: String,
//       enum: ["COD", "Card", "UPI", "BankTransfer"],
//       default: "COD",
//     },
//     itemsPrice: { type: Number, required: true, default: 0 },
//     shippingPrice: { type: Number, required: true, default: 0 },
//     taxPrice: { type: Number, required: true, default: 0 },
//     totalAmount: { type: Number, required: true, default: 0 },
//     isPaid: { type: Boolean, default: false },
//     paidAt: { type: Date },
//     status: {
//       type: String,
//       enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
//       default: "Pending",
//     },
//     notes: { type: String },
//   },
//   { timestamps: true }
// );

// orderSchema.pre("save", function (next) {
//   if (!this.orderNumber) {
//     this.orderNumber =
//       "BRD" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
//   }
//   next();
// });

// export default mongoose.model("Order", orderSchema);

import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    image: {
      type: String,
    },

    price: {
      type: Number,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    orderNumber: {
      type: String,
      unique: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
    },

    shippingAddress: {
      fullName: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      company: {
        type: String,
      },

      address: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      state: {
        type: String,
        required: true,
      },

      zip: {
        type: String,
        required: true,
      },

      country: {
        type: String,
        default: "India",
      },
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "Card", "UPI", "BankTransfer"],
      default: "COD",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    razorpayOrderId: {
      type: String,
      default: "",
    },

    razorpayPaymentId: {
      type: String,
      default: "",
    },

    razorpaySignature: {
      type: String,
      default: "",
    },

    itemsPrice: {
      type: Number,
      required: true,
      default: 0,
    },

    shippingPrice: {
      type: Number,
      required: true,
      default: 0,
    },

    taxPrice: {
      type: Number,
      required: true,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      default: 0,
    },

    isPaid: {
      type: Boolean,
      default: false,
    },

    paidAt: {
      type: Date,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.pre("save", function (next) {
  if (!this.orderNumber) {
    this.orderNumber =
      "BRD" +
      Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 90 + 10);
  }

  next();
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
