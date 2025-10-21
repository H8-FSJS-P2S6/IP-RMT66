const express = require('express');
const cors = require('cors');
const passport = require('./middlewares/passport');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const bookingRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin');
const notificationRoutes = require('./routes/notifications');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/bookings', bookingRoutes);
app.use('/admin', adminRoutes);
app.use('/notifications', notificationRoutes);

app.get('/doctors', async (req, res, next) => {
    const {
        User
    } = require('./models');
    try {
        const {
            specialization
        } = req.query;
        const where = {
            role: 'doctor'
        };
        if (specialization) where.specialization = specialization;

        const doctors = await User.findAll({
            where,
            attributes: ['id', 'name', 'specialization', 'profilePicture']
        });
        res.json(doctors);
    } catch (err) {
        next(err);
    }
});

app.get('/', (req, res) => {
    res.json({
        message: "Welcome to IP Health App API"
    });
});
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;