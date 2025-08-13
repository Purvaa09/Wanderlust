const express = require("express");
const router = express.Router();
const Listing = require("../models/listing"); // apna listing model path check karo

// Search route
router.get("/", async (req, res) => {
    const query = req.query.q || "";
    try {
        const listings = await Listing.find({
            location: { $regex: query, $options: "i" }
        });
        res.render("searchResults", { listings, query });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

module.exports = router;
