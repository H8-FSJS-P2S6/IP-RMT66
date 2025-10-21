const {
    User,
    Booking
} = require('../models');
const bcrypt = require('bcryptjs');

class AdminController {
    // === USER MANAGEMENT ===
    static async getAllUsers(req, res) {
        try {
            const users = await User.findAll({
                attributes: {
                    exclude: ['password']
                }
            });
            res.json(users);
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async createDoctor(req, res) {
        try {
            let {
                name,
                email,
                password,
                specialization,
                profilePicture
            } = req.body;

            name = `dr. ${name}, ${specialization}`;

            const hashed = bcrypt.hashSync(password, 10);
            const doctor = await User.create({
                name,
                email,
                password: hashed,
                role: "doctor",
                specialization,
                profilePicture
            });

            res.status(201).json(doctor);
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async updateDoctor(req, res, next) {
        try {
            const {
                id
            } = req.params;
            let {
                name,
                email,
                password,
                specialization,
                profilePicture
            } = req.body;

            const doctor = await User.findByPk(id);
            if (!doctor || doctor.role !== "doctor") throw {
                status: 404,
                message: "Doctor not found"
            };

            if (name && specialization) {
                doctor.name = `dr. ${name}, ${specialization}`;
            }
            doctor.email = email || doctor.email;
            doctor.specialization = specialization || doctor.specialization;
            doctor.profilePicture = profilePicture || doctor.profilePicture;
            if (password) doctor.password = bcrypt.hashSync(password, 10);

            await doctor.save();
            res.json({
                message: "Doctor updated",
                doctor
            });
        } catch (err) {
            next(err);
        }
    }

    static async deleteDoctor(req, res) {
        try {
            const {
                id
            } = req.params;
            const doctor = await User.findByPk(id);
            if (!doctor || doctor.role !== "doctor") {
                return res.status(404).json({
                    message: "Doctor not found"
                });
            }
            await doctor.destroy();
            res.json({
                message: "Doctor deleted"
            });
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    // === PATIENT MANAGEMENT ===
    static async deletePatient(req, res) {
        try {
            const {
                id
            } = req.params;
            const patient = await User.findByPk(id);
            if (!patient || patient.role !== "patient") {
                return res.status(404).json({
                    message: "Patient not found"
                });
            }
            await patient.destroy();
            res.json({
                message: "Patient deleted"
            });
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    // === BOOKING MANAGEMENT ===
    static async getAllBookings(req, res) {
        try {
            const bookings = await Booking.findAll({
                include: ["Doctor", "Patient"]
            });
            res.json(bookings);
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async deleteBooking(req, res) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id);
            if (!booking) return res.status(404).json({
                message: "Booking not found"
            });

            await booking.destroy();
            res.json({
                message: "Booking deleted"
            });
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }
}

module.exports = AdminController;