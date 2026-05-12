import express from 'express';
import * as aiService from '../services/aiService.js';

const router = express.Router();

router.post('/analyze', async (req, res) => {
  try {
    const { logs } = req.body;
    const analysis = await aiService.analyzeLogsWithAI(logs);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: 'AI analysis failed' });
  }
});

router.post('/story', async (req, res) => {
  try {
    const { events } = req.body;
    const story = await aiService.generateAttackStory(events);
    res.json(story);
  } catch (error) {
    res.status(500).json({ error: 'Story generation failed' });
  }
});

router.post('/predict', async (req, res) => {
  try {
    const { historicalData } = req.body;
    const prediction = await aiService.predictThreats(historicalData);
    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: 'Threat prediction failed' });
  }
});

router.post('/graphic-reply', async (req, res) => {
  try {
    const { scenario } = req.body;
    if (!scenario) return res.status(400).json({ error: 'Scenario text is required' });
    
    const visualData = await aiService.processGraphicScenario(scenario);
    res.json(visualData);
  } catch (error) {
    res.status(500).json({ error: 'Graphic generation failed' });
  }
});

export default router;
