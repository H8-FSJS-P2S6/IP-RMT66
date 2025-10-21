const express = require('express');
const router = express.Router();
const BookingController = require('../controllers/bookingController');
const { auth, isDoctor, isPatient } = require('../middlewares/auth');

router.post('/', auth, isPatient, BookingController.create);
router.put('/:id/reschedule', auth, isPatient, BookingController.requestReschedule);

router.put('/:id/approve', auth, isDoctor, BookingController.approve);
router.put('/:id/decline', auth, isDoctor, BookingController.decline);
router.put('/:id/approve-reschedule', auth, isDoctor, BookingController.approveReschedule);
router.put('/:id/done', auth, isDoctor, BookingController.markDone);
router.delete('/:id', auth, isDoctor, BookingController.delete);

module.exports = router;