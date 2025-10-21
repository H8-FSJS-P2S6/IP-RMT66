const {
    Booking,
    User
} = require('../models');

const {
    createNotification
} = require('../helpers/notify');

class BookingController {
    static async create(req, res, next) {
        try {
            const {
                DoctorId,
                date
            } = req.body;
            const bookingDate = new Date(date);
            const today = new Date();
            const diffDays = Math.ceil((bookingDate - today) / (1000 * 60 * 60 * 24));

            if (diffDays < 3) throw {
                status: 400,
                message: "Booking must be at least 3 days from now"
            };

            const booking = await Booking.create({
                date: bookingDate,
                DoctorId,
                PatientId: req.user.id,
                status: "pending"
            });

            const doctor = await User.findByPk(DoctorId);
            const patient = await User.findByPk(req.user.id);

            if (doctor) {
                await createNotification(
                    doctor.id,
                    `Patient ${patient.name} made a booking on ${bookingDate.toDateString()}`
                );
            }

            if (patient) {
                await createNotification(
                    patient.id,
                    `Your booking with ${doctor.name} awaiting approval`
                );
            }

            res.status(201).json(booking);
        } catch (err) {
            next(err);
        }
    }


    static async requestReschedule(req, res, next) {
        try {
            const {
                id
            } = req.params;
            const {
                newDate
            } = req.body;
            const booking = await Booking.findByPk(id, {
                include: ["Doctor", "Patient"]
            });

            if (!booking) throw {
                status: 404,
                message: "Booking not found"
            };
            if (booking.PatientId !== req.user.id) throw {
                status: 403,
                message: "Forbidden"
            };

            booking.date = newDate;
            booking.status = "reschedule_requested";
            await booking.save();

            await createNotification(
                booking.DoctorId,
                `Pasien ${booking.Patient.name} meminta reschedule ke ${new Date(newDate).toDateString()}`
            );

            res.json({
                message: "Reschedule requested",
                booking
            });
        } catch (err) {
            next(err);
        }
    }

    static async approve(req, res, next) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id, {
                include: ["Doctor", "Patient"]
            });

            if (!booking) throw {
                status: 404,
                message: "Booking not found"
            };
            if (booking.DoctorId !== req.user.id) throw {
                status: 403,
                message: "Forbidden"
            };

            booking.status = "confirmed";
            await booking.save();

            await createNotification(
                booking.PatientId,
                `Your booking with ${booking.Doctor.name} on ${booking.date.toDateString()} has been approved`
            );

            res.json({
                message: "Booking approved",
                booking
            });
        } catch (err) {
            next(err);
        }
    }

    static async decline(req, res, next) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id, {
                include: ["Doctor", "Patient"]
            });

            if (!booking) throw {
                status: 404,
                message: "Booking not found"
            };
            if (booking.DoctorId !== req.user.id) throw {
                status: 403,
                message: "Forbidden"
            };

            booking.status = "declined";
            await booking.save();

            await createNotification(
                booking.PatientId,
                `Your booking with ${booking.Doctor.name} on ${booking.date.toDateString()} has been rejected`
            );

            res.json({
                message: "Booking declined",
                booking
            });
        } catch (err) {
            next(err);
        }
    }


    static async approveReschedule(req, res, next) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id, {
                include: ["Doctor", "Patient"]
            });

            if (!booking) throw {
                status: 404,
                message: "Booking not found"
            };
            if (booking.DoctorId !== req.user.id) throw {
                status: 403,
                message: "Forbidden"
            };

            booking.status = "confirmed";
            await booking.save();

            await createNotification(
                booking.PatientId,
                `Reschedule your booking with ${booking.Doctor.name} has been approved for ${booking.date.toDateString()}`
            );

            res.json({
                message: "Reschedule approved",
                booking
            });
        } catch (err) {
            next(err);
        }
    }

    static async markDone(req, res, next) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id, {
                include: ["Doctor", "Patient"]
            });

            if (!booking) throw {
                status: 404,
                message: "Booking not found"
            };
            if (booking.DoctorId !== req.user.id) throw {
                status: 403,
                message: "Forbidden"
            };

            booking.status = "done";
            await booking.save();

            await createNotification(
                booking.PatientId,
                `Your consultation with ${booking.Doctor.name} has finished`
            );

            res.json({
                message: "Consultation marked as done",
                booking
            });
        } catch (err) {
            next(err);
        }
    }

    static async delete(req, res) {
        try {
            const {
                id
            } = req.params;
            const booking = await Booking.findByPk(id);

            if (!booking) return res.status(404).json({
                message: "Booking not found"
            });
            if (booking.DoctorId !== req.user.id) return res.status(403).json({
                message: "Forbidden"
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

module.exports = BookingController;