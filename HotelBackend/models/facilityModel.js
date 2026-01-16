const mongoose = require('mongoose');

const facilitiesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  Images: String,
  description: String,
  status: {
        type: String,
        enum: ['Active','Maintenance'],
        default: 'Active', 
  },
 catergory: {
        type: String,
        enum: ['Service','Connectivity', 'Recreation', 'infrastructure', 'Facility'],
        default: 'Service', 
  },
})
const Facility = mongoose.model('Facility', facilitiesSchema)

module.exports = Facility