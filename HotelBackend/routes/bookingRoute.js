const  express= require ("express")
const reservationController = require('../controllers/reservationController');
const router =express.Router()



router.route("/")
.post(reservationController.createReservation);
module.exports = router;
