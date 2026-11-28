const mongoose = require("mongoose");
const Book = require("../Models/book");

exports.createBook = async (req, res) => {
  try {
    const { title, author, category, publicationYear, available } = req.body;
    if (!title || !author || !category || publicationYear === undefined) {
      return res.status(400).json({
        message: "Les champs title, author, category et publicationYear sont obligatoires"
      });
    }

    const year = Number(publicationYear);
    if (!Number.isInteger(year) || year < 0) {
      return res.status(400).json({ message: "publicationYear doit être un entier positif ou nul" });
    }

    const book = await Book.create({
      title, author, category, publicationYear: year,
      ...(available === undefined ? {} : { available }),
      createdBy: req.user._id
    });

    return res.status(201).json({ message: "Livre ajouté avec succès", book });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("createdBy", "name email").sort({ createdAt: -1 });
    return res.status(200).json({ count: books.length, books });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    const book = await Book.findById(req.params.id).populate("createdBy", "name email");
    if (!book) return res.status(404).json({ message: "Livre introuvable" });
    return res.status(200).json({ book });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    const allowedFields = ["title", "author", "category", "publicationYear", "available"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Aucune donnée à modifier" });
    }
    if (updates.publicationYear !== undefined) {
      updates.publicationYear = Number(updates.publicationYear);
      if (!Number.isInteger(updates.publicationYear) || updates.publicationYear < 0) {
        return res.status(400).json({ message: "publicationYear doit être un entier positif ou nul" });
      }
    }

    const book = await Book.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!book) return res.status(404).json({ message: "Livre introuvable" });
    return res.status(200).json({ message: "Livre modifié avec succès", book });
  } catch (error) {
    return res.status(400).json({ message: "Données invalides", error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Identifiant invalide" });
    }
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Livre introuvable" });
    return res.status(200).json({ message: "Livre supprimé avec succès" });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};