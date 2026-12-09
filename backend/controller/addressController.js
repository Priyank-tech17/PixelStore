const Address = require('../models/Address');

 const saveAddress = async (req, res) => {
  try {

   const {
    fullName,
    phone,
    email,
    house,
    area,
    landmark,
    city,
    state,
    pincode,
    type,
   } = req.body;


       const address = new Address({
      fullName,
      phone,
      email,
      house,
      area,
      landmark,
      city,
      state,
      pincode,
      type,
    });

    await address.save();

    res.status(201).json({
      success: true,
      message: "Address Saved Successfully",
      address,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = { saveAddress };


