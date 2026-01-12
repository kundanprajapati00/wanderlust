const initdata = require("./data.js");
const mongoose = require("mongoose");
const listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("connection succesful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initdb = async () => {
  await listing.deleteMany({});
  initdata.data = initdata.data.map((obj) => ({
    ...obj,
    owner: "69596267d1aa1b4a467f15ec",
  }));
  await listing.insertMany(initdata.data);
  console.log("data was initialized");
};

initdb();
