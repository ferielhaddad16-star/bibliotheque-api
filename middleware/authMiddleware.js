
const jwt = require("jsonwebtoken");
const User = require("../Models/user");

const authMiddleware = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentification requise : Bearer token manquant"
      });
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token manquant"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET non configure"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (!decoded.id) {
      return res.status(401).json({
        message: "Token invalide : ID utilisateur manquant"
      });
    }

    const user = await User.findById(decoded.id)
      .select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Utilisateur non autorise"
      });
    }

    req.user = user;
    next();

  } catch (error) {
    console.error("Erreur JWT :", error.name);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expire, veuillez vous reconnecter"
      });
    }

    return res.status(401).json({
      message: "Token invalide"
    });
  }
};

module.exports = authMiddleware;
