const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/listingController");

router.get("/", c.getListings);
router.get("/my", auth, c.getMyListings);
router.get("/:id", c.getListing);
router.post("/", auth, c.createListing);
router.put("/:id", auth, c.updateListing);
router.delete("/:id", auth, c.deleteListing);

module.exports = router;
