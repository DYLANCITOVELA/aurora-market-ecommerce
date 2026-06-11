const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ message: "Usuario no encontrado" });
      }
      return next();
    } catch (error) {
      return res.status(401).json({ message: "No autorizado, token inválido" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No autorizado, no hay token" });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({ message: "Acceso denegado, se requiere rol de administrador" });
};

module.exports = { protect, admin };
