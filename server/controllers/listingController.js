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
    const { city, category, search, maxPrice } = req.query;
    const filter = { status: "available" }; // sold wali nahi dikhani

    // special characters ko safe banata hai
    const safe = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    if (city) filter.city = new RegExp(`^${safe(city)}$`, "i");
    if (category) filter.category = String(category);
    if (search) filter.title = new RegExp(safe(search), "i");
    if (maxPrice) filter.price = { $lte: Number(maxPrice) };

    const listings = await Listing.find(filter).sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(400).json({ message: err.message });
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
      return res.status(403).json({ message: "This is not your listing" });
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
    res.json({ message: "Listing deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getContact = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      "seller",
      "name phone",
    );
    if (!listing || !listing.seller)
      return res.status(404).json({ message: "Seller not found" });
    res.json({ name: listing.seller.name, phone: listing.seller.phone });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ seller: req.userId });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
