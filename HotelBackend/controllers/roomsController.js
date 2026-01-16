//const fs = require('fs');
const Room = require('../models/roomsModel');

//try{Rooms = JSON.parse(fs.readFileSync(`${__dirname}/../data/rooms.json`), "utf-8");}
//catch(err){console.log(err);}

 //console.log(Rooms);
exports.createRoom = async (req, res) => {
 try {const newRoom = await Room.create(req.body);

  res.status(201).json({
    status: 'success',
    data: {
      Room: newRoom
    }
  })}catch(err){
    res.status(400).json({
        status: 'fail',
        message: err.message
    });
 }
};
exports.getRoom = async(req, res,) => {
    const room = await Room.findById(req.params.id);

    if(!room){
        return res.status(404).json({
            status: 'fail',
            message: 'Room not found'
        });
    }

    res.status(200)
    .json(
        {data: 
            {room}
       });
};
exports.updateRoom = async (req, res) => {
    try {const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    if(!room){
        return res.status(404).json({
            status: 'fail',
            message: 'Room not found'
        });
    }

    res.status(200).json({
        status: 'success',
        data: {
            room
        }
    });
}catch(err){
    res.status(400).json({
        status: 'fail',
        message: err.message
    });
}
}

exports.getAllRooms = async (req, res) => {

try {const Rooms = await Room.find();
   // console.log(Rooms);
    res.status(200).json(
        {
            status: "success",
            results: Rooms.length,
            data:{ Rooms}
        }
    )
}catch(err){
    res.status(404).json({
        status: 'fail',
        message: err.message
    });
}
};
