import mongoose from "mongoose";

const WishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    products: [
      {
        productId: {
          type: String,
          required: true,
        },
        productType: {
          type: String,
          enum: ["normal", "seller"],
          required: true,
        },
        productDetails: {
          type: mongoose.Schema.Types.Mixed,
          default: null,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("wishlists", WishlistSchema);