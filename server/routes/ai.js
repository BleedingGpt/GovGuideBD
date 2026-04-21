import express from 'express';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import Service from '../models/Service.js';

dotenv.config();

const router = express.Router();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// SMART SEARCH - AI-powered intent classification
router.post('/search/smart', async (req, res) => {
  try {
    const { q, lang = 'en' } = req.body;
    if (!q) return res.status(400).json({ message: 'Query required' });

    // Get all services for context
    const services = await Service.find({}, 'title_en title_bn category intent_keywords');
    
    // Build context from services
    const serviceContext = services.map(s => 
      `- ${s.title_en} (${s.title_bn}) - Category: ${s.category}`
    ).join('\n');

    // Use Groq to classify intent
    const prompt = `You are a government service classifier. Given a user query, classify the intent and find the most relevant services.
    
Available services:
${serviceContext}

User query: "${q}"

Respond with JSON only (no other text):
{
  "intent": "the main intent (e.g., passport_renewal, nid_registration, business_license)",
  "matched_services": ["title_en of up to 3 most relevant services"],
  "suggestions": ["up to 3 suggested search terms"]
}`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      response_format: { type: 'json_object' }
    });

    const result = JSON.parse(completion.choices[0].message.content);

    // Find matching services from database
    const matchedServices = await Service.find({
      title_en: { $in: result.matched_services }
    }).limit(5);

    res.json({
      results: matchedServices,
      intent: result.intent,
      suggestions: result.suggestions
    });
  } catch (error) {
    console.error('Smart search error:', error);
    // Fallback to simple search
    try {
      const { q } = req.body;
      const services = await Service.find({
        $or: [
          { title_en: { $regex: q, $options: 'i' } },
          { title_bn: { $regex: q, $options: 'i' } },
          { intent_keywords: { $in: [new RegExp(q, 'i')] } }
        ]
      }).limit(10);
      res.json({ results: services, intent: 'fallback_search' });
    } catch (fallbackError) {
      res.status(500).json({ message: 'Search failed' });
    }
  }
});

// RECOMMENDATIONS - Related services
router.post('/recommend', async (req, res) => {
  try {
    const { category, current_service } = req.body;
    
    // Get related services from same category + related_services array
    const service = await Service.findById(current_service);
    if (!service) return res.json({ related: [] });

    const related = await Service.find({
      _id: { $ne: current_service },
      $or: [
        { category: category || service.category },
        { title_en: { $in: service.related_services || [] } }
      ]
    }).limit(5);

    res.json({ related });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ message: error.message });
  }
});

// TREND PREDICTOR - Seasonal patterns
router.get('/analytics/trends', async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    // Get view statistics grouped by month
    const now = new Date();
    const thirtyDaysAgo = new Date(now - days * 24 * 60 * 60 * 1000);
    
    const services = await Service.find({}, 'title_en views seasonal_trend created_at');
    
    // Simple rule-based predictions based on Bangladesh calendar
    const predictions = [
      { service: 'NID Renewal', month: 'January', reason: 'New year, school enrollment season', confidence: 0.85 },
      { service: 'Passport', month: 'January', reason: 'New year travel plans', confidence: 0.75 },
      { service: 'Trade License', month: 'January', reason: 'New business year', confidence: 0.70 },
      { service: 'Birth Certificate', month: 'July', reason: 'School admission deadline', confidence: 0.80 },
      { service: 'NID Registration', month: 'July', reason: 'Summer break, students', confidence: 0.75 }
    ];

    // Get most viewed services for analytics
    const topServices = services
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 10)
      .map(s => ({ title: s.title_en, views: s.views || 0 }));

    res.json({
      predicted_spikes: predictions,
      top_services: topServices,
      insight: 'NID and Passport services typically spike in January due to new year. Plan cache accordingly.'
    });
  } catch (error) {
    console.error('Trends error:', error);
    res.status(500).json({ message: error.message });
  }
});

export default router;