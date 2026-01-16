const Facility = require('../models/facilityModel');

exports.getAllFacilities = async (req, res) => {
 try {
    const facilities = await Facility.find();

    res.status(200).json({
        status: 'success',
        results: facilities.length,
        data: {
            facilities
        }
    });
 } catch(err){
    res.status(400).json({
        status: 'fail',
        message: err.message
    });
 }
};
exports.createFacility = async (req, res) => {
    try{
        const newFacility =Facility.create(req.body);

        res.status(201).json({
            status: 'success',
            data: {
                facilities: newFacility
            }
        });             
    }
catch(err){
    res.status(400).json({
        status: 'fail',
        message: err.message
    });
}
};  
