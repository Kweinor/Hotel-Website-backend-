const express = require('express');
const roomsController = require('../controllers/roomsController');
const router = express.Router();




router.route("/")
.get(roomsController.getAllRooms)
.post(roomsController.createRoom);

router.route("/:id")
.get(roomsController.getRoom)
.put(roomsController.updateRoom);


module.exports = router;