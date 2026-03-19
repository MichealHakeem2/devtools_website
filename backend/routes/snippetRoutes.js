const express = require('express');
const router = express.Router();
const Snippet = require('../models/Snippet');

// Create a new snippet
router.post('/', async (req, res) => {
  try {
    const { title, content, toolType } = req.body;
    const newSnippet = new Snippet({ title, content, toolType });
    const savedSnippet = await newSnippet.save();
    res.status(201).json(savedSnippet);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create snippet' });
  }
});

// Get all snippets
router.get('/', async (req, res) => {
  try {
    const snippets = await Snippet.find().sort({ createdAt: -1 });
    res.json(snippets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch snippets' });
  }
});

module.exports = router;
