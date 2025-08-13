const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn , isOwner , validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer');
const {storage} = require("../cloudConfig.js")
const upload = multer({storage});

router.route("/").
get( wrapAsync(listingController.index)).
post( isLoggedIn, upload.single('listing[image]'),validateListing, wrapAsync(listingController.createRoute));

// INDEX Route
// router.get("/", wrapAsync(listingController.index));


// NEW Route
router.get("/new", isLoggedIn, listingController.renderNewForm);



//search option
router.get("/search", wrapAsync(listingController.searchListings));

router.get("/search/suggestions", wrapAsync(listingController.searchSuggestions));



router.route("/:id").
get( wrapAsync(listingController.show)).
put( isLoggedIn, isOwner, upload.single('listing[image]'),validateListing, wrapAsync(listingController.updateListings)).
delete( isLoggedIn, isOwner,  wrapAsync(listingController.destroyListing));


// EDIT Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListing));



module.exports = router;
