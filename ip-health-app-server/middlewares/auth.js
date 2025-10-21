const { verifyToken } = require('../helpers/jwt');
const { User } = require('../models');

async function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw new Error("No token");

    const decoded = verifyToken(token);
    const user = await User.findByPk(decoded.id);
    if (!user) throw new Error("User not found");

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Unauthorized" });
  }
}

function isAdmin(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  next();
}

function isDoctor(req, res, next) {
  if (req.user.role !== "doctor") return res.status(403).json({ message: "Forbidden" });
  next();
}

function isPatient(req, res, next) {
  if (req.user.role !== "patient") return res.status(403).json({ message: "Forbidden" });
  next();
}

module.exports = { auth, isAdmin, isDoctor, isPatient };