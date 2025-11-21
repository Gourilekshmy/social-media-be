const mongoose = require("mongoose");
const { type } = require("os");

const postSchema = mongoose.Schema({
  topic: {
    type: String,
    required: true,
  },
  createdAt: { type: String, timestamps: true },

  comment: {
    type: String,
    required: true,
  },

  userMail: {
    type: String,
    required: true,
  },
  uploadedImages: {
    type: Array,
    required: true,
  },
});

module.exports = mongoose.model("post", postSchema);
