const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  toolType: {
    type: String,
    enum: ['JSON', 'Password', 'UUID', 'Base64', 'TextCleaner'],
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Snippet', snippetSchema);
