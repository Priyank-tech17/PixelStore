const mongoose = require("mongoose")

const addressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    house: {
      type: String,
      required: true,
    },

    area: {
      type: String,
      required: true,
    },

    landmark: {
      type: String,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      default: "Home",
    },
  },
  {
    timestamps: true,
  }
);

const model = mongoose.model("address",addressSchema);

module.exports = model