const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const { cloudinary } = require("../cloudConfig");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  images: [
    {
      url: String,
      filename: String,
    },
  ],
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: mongoose.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },
    coordinates: [Number], // [lng, lat]
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    if (listing.images && listing.images.length > 0) {
      for (let img of listing.images) {
        await cloudinary.uploader.destroy(img.filename);
      }
    }

    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
