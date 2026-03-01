// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// main()
//   .then(() => {
//     console.log("connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
// }

// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData.data = initData.data.map((obj)=>({...obj,owner:"6995c8f2058e043f838c5c87"}));
//   await Listing.insertMany(initData.data);
//   console.log("data was initialized");
// };

// initDB();

require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const Listing = require("../models/listing");
const { cloudinary } = require("../cloudConfig");
const path = require("path");
const fs = require("fs");

const OWNER_ID = "6995c8f2058e043f838c5c87";

const listingsData = [
  {
    title: "Luxury Beachfront Villa",
    description:
      "Experience ultimate luxury in this stunning beachfront villa with private pool.",
    price: 6500,
    location: "Goa",
    country: "India",
  },
  {
    title: "Cozy Mountain Cabin",
    description:
      "Escape into nature with this peaceful mountain cabin surrounded by scenic views.",
    price: 2800,
    location: "Manali",
    country: "India",
  },
];

const imagesFolder = path.join(__dirname, "images");

function getRandomImages(count = 5) {
  const files = fs.readdirSync(imagesFolder);
  const shuffled = files.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

async function initDB() {
  console.log("Connecting Mongo...");
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
  console.log("Mongo Connected");

  await Listing.deleteMany({});
  console.log("Old listings cleared");

  for (let data of listingsData) {
    console.log("Creating:", data.title);

    let uploadedImages = [];

    const randomImages = getRandomImages(5);

    for (let img of randomImages) {
      const imagePath = path.join(imagesFolder, img);

      const result = await cloudinary.uploader.upload(imagePath, {
        folder: "wanderlust_DEV",
      });

      uploadedImages.push({
        url: result.secure_url,
        filename: result.public_id,
      });
    }

    const listing = new Listing({
      title: data.title,
      description: data.description,
      price: data.price,
      location: data.location,
      country: data.country,
      owner: OWNER_ID,
      images: uploadedImages,
    });

    await listing.save();

    console.log("Added:", data.title);
  }

  console.log("Database Seeded Successfully!");

  mongoose.connection.close();
}

initDB();
