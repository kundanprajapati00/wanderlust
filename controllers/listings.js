const listing = require("../models/listing");

module.exports.index = async (req, res) => {
  let allListing = await listing.find({});
  res.render("./listings/index.ejs", { allListing });
};

module.exports.renderNewForm = (req, res) => {
  res.render("./listings/new.ejs");
};

const Listing = require("../models/listing");

module.exports.createListing = async (req, res, next) => {
  try {
    // 1️⃣ Image data
    let url = req.file.path;
    let filename = req.file.filename;

    // 2️⃣ Create listing from form data
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    // 3️⃣ Get address from form
    const location = req.body.listing.location;

    // 4️⃣ Geocode address using Nominatim
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${location}`,
      {
        headers: {
          "User-Agent": "wanderlust-project",
        },
      }
    );

    const geoData = await geoRes.json();

    // 5️⃣ If address not found
    if (!geoData.length) {
      req.flash("error", "Invalid address");
      return res.redirect("/listing/new");
    }

    // 6️⃣ Extract latitude & longitude
    const lat = geoData[0].lat;
    const lng = geoData[0].lon;

    // 7️⃣ Save as GeoJSON
    newListing.geometry = {
      type: "Point",
      coordinates: [lng, lat], // GeoJSON → [lng, lat]
    };

    // 8️⃣ Save listing
    await newListing.save();

    req.flash("success", "New Listing Created");
    res.redirect("/listing");
  } catch (err) {
    next(err);
  }
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const list = await listing
    .findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!list) {
    req.flash("error", " Your Listing does,not exist ");
    return res.redirect("/listing");
  }
  res.render("./listings/show.ejs", { list });
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const list = await listing.findById(id);
  let originalImgUrl = list.image.url;
  originalImgUrl = originalImgUrl.replace("/upload", "/upload/w_250");
  res.render("./listings/edit.ejs", { list, originalImgUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let newlisting = req.body.listing;
  let update_listing = await listing.findByIdAndUpdate(id, newlisting, {
    new: true,
  });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    update_listing.image = { url, filename };
    await update_listing.save();
  }

  req.flash("success", "Listing updated");
  // console.log(newlisting);
  res.redirect(`/listing/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  await listing.findByIdAndDelete(id);
  req.flash("success", " Listing deleted");
  res.redirect(`/listing`);
};
