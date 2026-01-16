const express = require('express');
const app = express();
const port = 3000;
const roomsRouter = require('./routes/roomsRoute');
const facilityRouter = require('./routes/facilityRoute');
const reservationRouter = require('./routes/bookingRoute');
const cors = require("cors");



app.use(cors());
app.use(express.json());
app.use('/data', express.static(__dirname + '/data'));





//console.log(process.env);
app.use("/api/v1/rooms", roomsRouter);
app.use("/api/v1/facilities", facilityRouter);
app.use("/api/v1/bookings", reservationRouter);




app.use((req, res)=>{
   res.status(404).json({
    status: 'fail',
    message: `Can't find ${req.originalUrl} on this server!`
   })
})

//app.route('/id').get(getRoom)

module.exports = app;
