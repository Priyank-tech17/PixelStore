const express = require("express");
const { saveAddress } = require("../controller/addressController");

const router = express.Router();

router.post("/saveaddress", saveAddress);

module.exports = router;



