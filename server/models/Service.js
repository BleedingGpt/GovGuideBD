import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title_en: {
    type: String,
    required: true
  },
  title_bn: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  description_en: {
    type: String
  },
  description_bn: {
    type: String
  },
  documents: {
    type: [String]
  },
  documents_bn: {
    type: [String]
  },
  fees: {
    type: Number,
    default: 0
  },
  processing_time: {
    type: String
  },
  office_info: {
    locations: [String],
    contacts: [String],
    websites: [String]
  },
  office_info_bn: {
    locations: [String],
    contacts: [String],
    websites: [String]
  },
  intent_keywords: {
    type: [String]
  },
  related_services: {
    type: [String]
  },
  related_services_bn: {
    type: [String]
  },
  seasonal_trend: {
    peak_months: [Number],
    reason: String
  },
  views: {
    type: Number,
    default: 0
  },
  is_premium: {
    type: Boolean,
    default: false
  },
  // --- PROCEDURE WIZARD FIELDS (v2.0) ---
  procedure_en: {
    type: [String],
    default: []
  },
  procedure_bn: {
    type: [String],
    default: []
  },
  common_mistakes_en: {
    type: [String],
    default: []
  },
  common_mistakes_bn: {
    type: [String],
    default: []
  },
  official_links: {
    type: [String],
    default: []
  },
  legal_framework_en: {
    type: [String],
    default: []
  },
  legal_framework_bn: {
    type: [String],
    default: []
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Service', serviceSchema);