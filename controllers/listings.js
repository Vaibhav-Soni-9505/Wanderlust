const Listing = require("../models/listing.js");
const { cloudinary } = require("../cloudConfig");
const axios = require("axios");

module.exports.index = async (req, res, next) => {
  const { location } = req.query;

  let allListings;

  if (location) {

    allListings = await Listing.find({
      location: { $regex: location, $options: "i" }
    });

    if (allListings.length === 0) {
      req.flash("error", `No listings found for "${location}"`);
      return res.redirect("/listings");
    }

  } else {
    allListings = await Listing.find({});
  }

  res.render("listings/index", { allListings});
};

module.exports.renderNewForm = (req, res) => {
  res.render("./listings/new.ejs");
};

module.exports.showListing = async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist");
    return res.redirect("/listings");
  }
  res.render("./listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
  if (req.files && req.files.length > 5) {
    req.flash("error", "You can upload maximum 5 images only.");
    return res.redirect("/listings/new");
  }

  const location = req.body.listing.location;

  const geoResponse = await axios.get(
    "https://nominatim.openstreetmap.org/search",
    {
      params: {
        q: location,
        format: "json",
        limit: 1,
      },
      headers: {
        "User-Agent": "wanderlust",
      },
    },
  );

  if (!geoResponse.data.length) {
    req.flash("error", "Location not found");
    return res.redirect("/listings/new");
  }

  const { lat, lon } = geoResponse.data[0];

  let newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  newListing.geometry = {
    type: "Point",
    coordinates: [lon, lat], // IMPORTANT: [lng, lat]
  };

  if (req.files) {
    newListing.images = req.files.map((file) => ({
      url: file.path,
      filename: file.filename,
    }));
  }

  await newListing.save();

  req.flash("success", "New Listing Created!");
  res.redirect(`/listings`);
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist");
    return res.redirect("/listings");
  }

  res.render("./listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  if (req.files && req.files.length > 5) {
    req.flash("error", "You can upload maximum 5 images only.");
    return res.redirect(`/listings/${id}/edit`);
  }

  let listing = await Listing.findById(id);

  if (req.files && listing.images.length + req.files.length > 5) {
    req.flash("error", "Maximum 5 images allowed per listing.");
    return res.redirect(`/listings/${id}/edit`);
  }

  Object.assign(listing, req.body.listing);

  if (req.files && req.files.length > 0) {
    let newImages = req.files.map((file) => ({
      url: file.path,
      filename: file.filename,
    }));
    listing.images.push(...newImages);
  }

  if (req.body.deleteImages) {
    let deleteList = req.body.deleteImages;

    if (!Array.isArray(deleteList)) {
      deleteList = [deleteList];
    }

    deleteList = deleteList.filter((f) => f && f.trim() !== "");

    for (let filename of deleteList) {
      let index = listing.images.findIndex((img) => img.filename === filename);

      if (index !== -1) {
        listing.images.splice(index, 1);
      }

      try {
        await cloudinary.uploader.destroy(filename);
      } catch (err) {}
    }
  }

  await listing.save();

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res, next) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "Listings Deleted");
  console.log(deletedListing);
  res.redirect("/listings");
};
