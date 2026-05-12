import express from 'express';

const router = express.Router();

let investigations = [];

// Get all investigations
router.get('/', (req, res) => {
  res.json(investigations);
});

// Start new investigation
router.post('/', (req, res) => {
  const { title, description, threatId } = req.body;
  
  const investigation = {
    id: `INV-${Date.now()}`,
    title: title || 'New Investigation',
    description: description || '',
    threatId: threatId,
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    notes: [],
    artifacts: []
  };
  
  investigations.push(investigation);
  res.json(investigation);
});

// Add note to investigation
router.post('/:id/notes', (req, res) => {
  const { id } = req.params;
  const { content, author } = req.body;
  
  const investigation = investigations.find(inv => inv.id === id);
  if (investigation) {
    const note = {
      id: Date.now(),
      content,
      author,
      timestamp: new Date().toISOString()
    };
    investigation.notes.push(note);
    investigation.updatedAt = new Date().toISOString();
    return res.json(note);
  }
  
  res.status(404).json({ error: 'Investigation not found' });
});

export default router;
