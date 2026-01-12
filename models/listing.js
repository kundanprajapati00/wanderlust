// const mongoose = require("mongoose");
// const schema = mongoose.Schema;

// const listingschema = new schema({
//   title:{
//     type:String,
//     required:true
//   },
//   description:{
//     type:String,
//   },
//   image:{
//     type:String,
//     default:"https://unsplash.com/photos/ocean-waves-crashing-on-shore-during-sunset--abb1uYI9LA",
//     set: (v) => v === ""?"https://unsplash.com/photos/ocean-waves-crashing-on-shore-during-sunset--abb1uYI9LA": v,
//   },
//   price:{
//     type:Number,
//     required:true
//   },
//   location:{
//     type:String,
//   },
//   country:{
//     type:String,
//   },
// });

// const listing = mongoose.model("listing",listingschema);

// module.exports = listing;

const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingschema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,

  image: {
    url: String,
    filename: String,
  },

  price: {
    type: Number,
    required: true,
  },
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
});

listingschema.index({ geometry: "2dsphere" });

listingschema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

module.exports = mongoose.model("Listing", listingschema);
