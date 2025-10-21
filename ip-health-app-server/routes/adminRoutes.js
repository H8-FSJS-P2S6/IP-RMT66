const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { auth, isAdmin } = require('../middlewares/auth');

router.get('/users', auth, isAdmin, AdminController.getAllUsers);

router.post('/doctors', auth, isAdmin, AdminController.createDoctor);
router.put('/doctors/:id', auth, isAdmin, AdminController.updateDoctor);
router.delete('/doctors/:id', auth, isAdmin, AdminController.deleteDoctor);

router.delete('/patients/:id', auth, isAdmin, AdminController.deletePatient);

router.get('/bookings', auth, isAdmin, AdminController.getAllBookings);
router.delete('/bookings/:id', auth, isAdmin, AdminController.deleteBooking);

module.exports = router;