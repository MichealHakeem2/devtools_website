const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');
const GuestSession = require('../models/GuestSession');

// In-memory fallback for local development if MongoDB is not connected
const memoryStore = new Map();

// Helper to get or create guest session
const getSession = async (req, res) => {
  let guestId = req.cookies.guestId;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

  if (!guestId) {
    guestId = uuidv4();
    res.cookie('guestId', guestId, { maxAge: 365 * 24 * 60 * 60 * 1000, httpOnly: true });
  }

  // Check if MongoDB is actually connected
  const isMongoUp = mongoose.connection.readyState === 1;

  if (isMongoUp) {
    try {
      let session = await GuestSession.findOne({ guestId });
      if (!session) {
        session = new GuestSession({ guestId, ip });
        await session.save();
      } else {
        session.ip = ip;
        session.lastVisitAt = new Date();
        await session.save();
      }
      return session;
    } catch (err) {
      console.error('Database query failed. Falling back to in-memory store.', err.message);
      // Let it fall through to memoryStore below
    }
  }

  // Fallback to in-memory store if DB is down or query failed
  if (!memoryStore.has(guestId)) {
    console.log(`[SESSION] Creating new memory session for CID: ${guestId}`);
    memoryStore.set(guestId, { guestId, ip, lastToolUsed: 'Home', isMemoryOnly: true });
  }
  
  const session = memoryStore.get(guestId);
  console.log(`[SESSION] Returning memory session for CID: ${guestId}`);
  return session;
};

// Get guest details
router.get('/me', async (req, res) => {
  try {
    const session = await getSession(req, res);
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update last action
router.post('/activity', async (req, res) => {
  try {
    const toolName = req.body?.toolName || 'Unknown Tool';
    console.log(`[ACTIVITY] Tracking tool: ${toolName}`);
    
    const session = await getSession(req, res);
    
    if (!session) {
      throw new Error('Failed to retrieve or create session');
    }

    session.lastToolUsed = toolName;

    if (session.save && typeof session.save === 'function') {
      await session.save();
    } else {
      // Update memory store
      memoryStore.set(session.guestId, session);
    }
    res.json({ success: true });
  } catch (err) {
    console.error('[ACTIVITY ERROR]', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
