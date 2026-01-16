const express = require('express');
const facilityController = require('../controllers/facilitiesController');
const router = express.Router();


router.route("/")
   .get(facilityController.getAllFacilities)
    .post(facilityController.createFacility);

module.exports = router; 