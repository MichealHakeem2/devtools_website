require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const cookieParser = require('cookie-parser');
const snippetRoutes = require('./routes/snippetRoutes');
const guestRoutes = require('./routes/guestRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: true, credentials: true })); // Allow credentials for cookies
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use('/api/snippets', snippetRoutes);
app.use('/api/guest', guestRoutes);

// Static frontend serving from /frontend/dist (Vite output)
const frontendPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendPath));

// Fallback to index.html for React Router SPA logic
app.get('/*path', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Database connection
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

if (mongoUri && !mongoUri.includes('<db_password>')) {
  mongoose.connect(mongoUri)
    .then(() => console.log('Connected to MongoDB Atlas successfully'))
    .catch((err) => console.error('Failed to connect to MongoDB. Guest session storage will be disabled.', err));
} else {
  console.warn('MongoDB URI missing or contains placeholder. Guest data will not be persisted in the cloud.');
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n\x1b[32m🚀 QuickDevTools Full-stack server running on port ${PORT}\x1b[0m`);
  console.log(`\x1b[36m🔗 http://localhost:${PORT}\x1b[0m\n`);
});
