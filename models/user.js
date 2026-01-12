const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userschema = Schema({
  email: {
    type: String,
    required: true,
  },
});

userschema.plugin(passportLocalMongoose); // automatically implement hashing salting username etc... and some methods also.

module.exports = mongoose.model("User", userschema);
