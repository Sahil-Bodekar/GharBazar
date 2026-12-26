const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ["sofa", "bed", "table", "chair", "wardrobe", "storage", "other"],
    },

    condition: {
      type: String,
      required: true,
      enum: ["like-new", "good", "fair"],
    },

    city: { type: String, required: true },

    images: [{ type: String }],

    status: { type: String, enum: ["available", "sold"], default: "available" },
  },
  { timestamps: true },
);

module.exports = new mongoose.model("Listing", listingSchema);
