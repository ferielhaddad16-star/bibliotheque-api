
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./db/connect");
const userRouter = require("./Routes/userRouter");
const bookRouter = require("./Routes/bookRouter");

const app = express(); console.log("INDEX.JS ACTIF");

// Middlewares
app.use(cors());
app.use(express.json());

// Route principale
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Bienvenue dans l'API de gestion de bibliothèque"
  });
});

// Routes
app.use("/users", userRouter);
app.use("/books", bookRouter);
app.get("/test-server", (req, res) => {
  res.json({ message: "Serveur correct !" });
});
// Route 404
app.use((req, res) => {
  res.status(404).json({
    message: "Route introuvable"
  });
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) {
      throw new Error("Veuillez configurer JWT_SECRET et MONGODB_URI dans .env");
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Erreur serveur :", error.message);
    process.exit(1);
  }
};

startServer();
