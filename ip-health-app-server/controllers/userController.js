const {
    User
} = require('../models');
const bcrypt = require('bcryptjs');

class UserController {
    static async getProfile(req, res) {
        try {
            const user = await User.findByPk(req.user.id, {
                attributes: {
                    exclude: ['password']
                }
            });
            res.json(user);
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async updateProfile(req, res) {
        try {
            const {
                name,
                specialization,
                profilePicture
            } = req.body;
            const user = await User.findByPk(req.user.id);

            if (!user) return res.status(404).json({
                message: "User not found"
            });

            user.name = name || user.name;
            if (user.role === "doctor") {
                user.specialization = specialization || user.specialization;
            }
            user.profilePicture = profilePicture || user.profilePicture;

            await user.save();
            res.json({
                message: "Profile updated",
                user
            });
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async updatePassword(req, res, next) {
        try {
            const {
                oldPassword,
                newPassword
            } = req.body;
            const user = await User.findByPk(req.user.id);
            if (!user) throw {
                status: 404,
                message: "User not found"
            };
            if (!user.password) throw {
                status: 400,
                message: "Social login user cannot change password"
            };

            const valid = bcrypt.compareSync(oldPassword, user.password);
            if (!valid) throw {
                status: 401,
                message: "Old password incorrect"
            };

            user.password = bcrypt.hashSync(newPassword, 10);
            await user.save();

            res.json({
                message: "Password updated successfully"
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = UserController;