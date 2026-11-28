const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Le titre est obligatoire"],
      trim: true
    },
    author: {
      type: String,
      required: [true, "L'auteur est obligatoire"],
      trim: true
    },
    category: {
      type: String,
      required: [true, "La catégorie est obligatoire"],
      trim: true
    },
    publicationYear: {
      type: Number,
      required: [true, "L'année de publication est obligatoire"],
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "L'année doit être un nombre entier"
      }
    },
    available: {
      type: Boolean,
      default: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);