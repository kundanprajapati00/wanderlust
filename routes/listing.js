const express = require("express");
const router = express.Router();
const listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedin, isOwner, validatelisting } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedin,
    validatelisting,
    upload.single("listing[image]"),
    wrapAsync(listingController.createListing)
  );

router.get("/new", isLoggedin, listingController.renderNewForm);
// router.post("/listing", async (req,res) => {
//   let{title,description,image,price,location,country} = req.body;
//     const newlisting = new listing({
//     title:title,
//     description: description,
//     image:{
//       url:image,
//     },
//     price:price,
//     location:location,
//     country:country,
//   });
//  await newlisting.save();
//   res.redirect("/listing");
// });

// ------------------- Show route ------------

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .patch(
    isLoggedin,
    isOwner,
    upload.single("listing[image]"),
    validatelisting,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedin, isOwner, wrapAsync(listingController.destroyListing));

// --------------- edit route---------------

router.get(
  "/:id/edit",
  isLoggedin,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

module.exports = router;
