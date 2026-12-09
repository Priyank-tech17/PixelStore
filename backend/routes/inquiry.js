const router = require('express').Router();

const {addinquiry,getinquiry} = require('../controller/inquiry');


router.post('/addinquiry', addinquiry)

router.get('/getinquiry',getinquiry);

module.exports = router