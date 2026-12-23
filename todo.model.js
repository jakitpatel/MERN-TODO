const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  todo_description: { type: String, required: true, trim: true, maxlength: 500 },
  todo_responsible: { type: String, trim: true, maxlength: 120, default: "" },
  todo_priority: { type: String, enum: ["", "Low", "Medium", "High"], default: "" },
  todo_completed: { type: Boolean, default: false }
}, { strict: "throw" });

module.exports = mongoose.model("Todo", schema);
