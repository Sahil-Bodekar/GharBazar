const Listing = require("../models/Listing");

const fields = [
  "title",
  "description",
  "price",
  "category",
  "condition",
  "city",
  "images",
  "status",
];

function getData(body = {}) {
  const data = {};
  fields.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
}

exports.createListing = async (req, res) => {
  try {
    const listing = await Listing.create({
      ...getData(req.body),
      seller: req.userId,
    });
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// READ: All listing
exports.getListings = async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ: one listing
exports.getListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE
exports.updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    if (listing.seller.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "bhai Ye tumhari listing nahi hai" });
    }
    Object.assign(listing, getData(req.body));
    await listing.save();
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//DELETE
exports.deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing nahi mili" });
    if (listing.seller.toString() !== req.userId) {
      return res.status(403).json({ message: "Ye tumhari listing nahi hai" });
    }
    await listing.deleteOne();
    res.json({ message: "Listing delete ho gayi" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
