const listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
  let oldlisting = await listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  oldlisting.reviews.push(newReview);

  await newReview.save();
  await oldlisting.save();
  req.flash("success", "New review added");
  res.redirect(`/listing/${oldlisting._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "review deleted");

  res.redirect(`/listing/${id}`);
};
