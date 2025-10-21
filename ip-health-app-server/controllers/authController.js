const {
    User
} = require('../models');
const bcrypt = require('bcryptjs');
const {
    signToken
} = require('../helpers/jwt');

class AuthController {

    static async login(req, res, next) {
        try {
            const {
                email,
                password
            } = req.body;
            const user = await User.findOne({
                where: {
                    email
                }
            });
            if (!user) throw {
                status: 401,
                message: "Invalid email/password"
            };

            const valid = bcrypt.compareSync(password, user.password);
            if (!valid) throw {
                status: 401,
                message: "Invalid email/password"
            };

            const token = signToken({
                id: user.id,
                role: user.role
            });
            res.json({
                access_token: token,
                role: user.role
            });
        } catch (err) {
            next(err);
        }
    }


    static async register(req, res) {
        try {
            const {
                name,
                email,
                password
            } = req.body;
            const hashed = bcrypt.hashSync(password, 10);
            const user = await User.create({
                name,
                email,
                password: hashed,
                role: "patient"
            });
            res.status(201).json(user);
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }

    static async googleLogin(req, res) {
        try {
            const {
                email,
                name
            } = req.user;
            let user = await User.findOne({
                where: {
                    email
                }
            });
            if (!user) {
                user = await User.create({
                    name,
                    email,
                    password: null,
                    role: "patient"
                });
            }
            const token = signToken({
                id: user.id,
                role: user.role
            });
            res.json({
                access_token: token,
                role: user.role
            });
        } catch (err) {
            res.status(500).json({
                message: err.message
            });
        }
    }
}

module.exports = AuthController;