---
marp: true
theme: gaia
paginate: true
size: 16:9
style: |
  section {
    font-family: 'Segoe UI', system-ui, sans-serif;
    padding: 40px 50px;
  }
  section img {
    width: 100%;
    height: auto;
    max-height: 70vh;
    object-fit: contain;
  }
  section.title {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: #f8fafc;
  }
  section.title h1 {
    color: #38bdf8;
    font-size: 3.5em;
  }
  section.lead {
    text-align: center;
    padding-top: 80px;
  }
  section.lead h2 {
    color: #1e40af;
  }
  section.dark {
    background: #0f172a;
    color: #e2e8f0;
  }
  section.dark h2 {
    color: #38bdf8;
    border-bottom: 3px solid #38bdf8;
    padding-bottom: 15px;
    display: inline-block;
  }
  section.dark ul li::before {
    color: #38bdf8;
  }
  code {
    background: #1e293b;
    color: #86efac;
  }
  .highlight {
    color: #38bdf8;
    font-weight: 600;
  }
  .highlight-pink {
    color: #f472b6;
    font-weight: 600;
  }
  .status-done {
    background: #22c55e;
    color: white;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 0.8rem;
  }
  .badge {
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    padding: 4px 12px;
    border-radius: 8px;
    font-size: 0.85rem;
  }
  /* Screenshot slides - full width/height */
  section.screenshot {
    background: #0f172a;
    padding: 30px 40px 30px 40px;
  }
  section.screenshot img {
    width: 100%;
    height: 100%;
    max-height: calc(100vh - 100px);
    object-fit: contain;
  }
---

<!-- Slide 1: Title -->
class: title
backgroundImage: linear-gradient(135deg, #0f172a 0%, #1e293b 100%)

# GovGuide BD
## Bangladesh Government Services Portal

### A Full-Stack Web Application for Bangladeshi Citizens

*Built with Next.js • Express • MongoDB • Groq AI*

---

<!-- Slide 2: Homepage -->
class: screenshot
![600](WhatsApp%20Image%202026-04-24%20at%201.09.23%20AM.jpeg)

---

<!-- Slide 3: Services -->
class: screenshot
![600](WhatsApp%20Image%202026-04-24%20at%201.09.44%20AM.jpeg)

---

<!-- Slide 4: Service Detail -->
class: screenshot
![600](WhatsApp%20Image%202026-04-24%20at%201.10.20%20AM.jpeg)

---

<!-- Slide 5: Admin CMS -->
class: screenshot
![600](WhatsApp%20Image%202026-04-24%20at%201.10.49%20AM.jpeg)

---

<!-- Slide 6: Problem -->
class: dark

## The Problem

### Finding government services in Bangladesh is difficult

- ❌ No central website for all services
- ❌ Information scattered across many sources
- ❌ Language barrier for non-English speakers
- ❌ Complex procedures unclear to citizens
- ❌ No AI-powered guidance available

<div class="box" style="background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.3); padding: 20px; border-radius: 12px; margin-top: 30px;">
  <span class="highlight">Our Solution:</span> A centralized portal with AI search and full Bangla support
</div>

---

<!-- Slide 7: Solution Overview -->
class: lead

## Our Solution

### GovGuide BD - One Platform for All Government Services

✓ Unified access to NID, Passport, Land, Business services

✓ AI-powered smart search

✓ Complete English + Bangla (বাংলা) bilingual support

✓ Admin CMS for service management

✓ Mobile-responsive design

---

<!-- Slide 8: Tech Stack -->
class: dark

## Tech Stack

### Built with Modern Technologies

| **Layer** | **Technology** |
|----------|---------------|
| **Frontend** | Next.js 14+ (App Router) |
| **Styling** | Tailwind CSS + GSAP Animations |
| **Backend** | Express.js |
| **Database** | MongoDB Atlas |
| **AI** | Groq API (llama-3.3-70b-versatile) |
| **Frontend Hosting** | Vercel |
| **Backend Hosting** | Render |

---

<!-- Slide 9: Key Features -->
class: dark

## Key Features

### What makes GovGuide special

- 🔍 **AI Smart Search** — Intent classification understands natural language
- 🌐 **Bilingual Support** — Full English and Bangla (বাংলা) interface
- 📱 **Mobile First** — Responsive design works on all devices
- 👥 **User Authentication** — Login/Register/Dashboard
- ⚙️ **Admin CMS** — Full CRUD for service management
- 📊 **Analytics** — Trend predictions for seasonal services
- 🎨 **Smooth Animations** — GSAP-powered visual experience

---

<!-- Slide 10: Architecture -->
class: dark

## System Architecture

### How GovGuide Works

```
┌──────────────────┐      ┌─────────────────┐
│   User Browser   │──────│    Vercel       │
│  (Frontend)      │      │   (Next.js)     │
└──────────────────┘      └────────┬────────┘
                                  │
                          ┌────────▼────────┐
                          │   Groq AI API   │
                          │ (Smart Search)  │
                          └────────┬────────┘
                                   │
                          ┌────────▼────────┐
                          │     Render    │
                          │  (Express)   │
                          └────────┬────────┘
                                   │
                          ┌────────▼────────┐
                          │   MongoDB    │
                          │   Database  │
                          └─────────────────┘
```

---

<!-- Slide 11: Database Schema -->
class: dark

## Database Schema

### MongoDB Service Model

```javascript
{
  title_en: String,         // "New NID Registration"
  title_bn: String,        // "এনআইডি নিবন্ধন"
  description_en: String,
  description_bn: String,   // বাংলা বর্ণনা
  category: String,        // "nid" | "passport" | "land" | "business"
  fees: String,          // "Free" | "345 Tk"
  processing_time: String,
  documents: [String],    // ["Application Form", "Photo"]
  documents_bn: [String], // ["আবেদন পত্র", "ছবি"]
  related_services: [String],
  office_info: {
    locations: [String],
    contacts: [String]
  }
}
```

---

<!-- Slide 12: AI Features -->
class: lead

## AI-Powered Features

### Smart Search + Recommendations

**🔍 Intent Classification**
> User: "How do I renew my passport?"
> → Matches "Passport Renewal" service

**📊 Trend Predictor**
> Predicts seasonal demands based on Bangladesh calendar

**🎯 Related Services**
> Suggests related services from same category

---

<!-- Slide 13: Bilingual Support -->
class: dark

## Bilingual Interface

### Full English + Bangla Support

| **Feature** | **English** | **Bangla** |
|------------|-------------|------------|
| Navigation | Services | সেবাসমূহ |
| Search | Search services... | সেবা খুঁজুন... |
| NID | National ID | জাতীয় পরিচয়পত্র |
| Passport | Passport | পাসপোর্ট |
| Fee | Free | বিনামূল্যে |

---

<!-- Slide 14: Pages & Routes -->
class: dark

## Pages & Routes

### Complete Site Structure

```
/                    → Homepage
/services            → All Services (filterable)
/search              → AI Search Results
/service/[id]        → Service Details
/login               → User Login
/register            → User Registration
/dashboard           → User Dashboard
/admin               → Admin Dashboard
/admin/services       → Manage Services
/api/services        → Services API
/api/ai/search/smart → AI Search
```

---

<!-- Slide 15: Deployment -->
class: dark

## Deployment

### Live on Production

| **Service** | **Platform** | **URL** |
|-------------|--------------|---------|
| **Frontend** | Vercel | https://gov-guide-bd.vercel.app |
| **Backend** | Render | (configured) |
| **Database** | MongoDB Atlas | (free tier) |

**Demo Access:**
- Admin Panel: `/admin`
- Email: `admin@govguide.bd`
- Password: `admin123`

---

<!-- Slide 16: Challenges Faced -->
class: dark

## Challenges & Solutions

| **Challenge** | **Solution** |
|---------------|---------------|
| Bilingual UI | Translation objects (t = {en: {}, bn: {}}) |
| Language sync | localStorage + 'lang-changed' event |
| Schema changes | Re-seed database after updates |
| AI search accuracy | Prompt engineering with Groq |

---

<!-- Slide 17: Future Improvements -->
class: lead

## Future Improvements

### What's Next for GovGuide?

- 📝 **Step-by-Step Guides** — AI generates guided walkthroughs
- 💳 **Payment Gateway** — Premium guide purchases
- 🔐 **OAuth Login** — Google/Facebook authentication
- 📈 **Real-time Analytics** — Live admin dashboard
- 📱 **Mobile App** — iOS/Android applications

---

<!-- Slide 18: Thank You -->
class: title
backgroundImage: linear-gradient(135deg, #0f172a 0%, #1e293b 100%)

# Thank You!

## Questions?

<span style="font-size: 1.2rem; color: #94a3b8;">
  🔗 github.com/bleeding-steel/govguide<br>
  🌐 gov-guide-bd.vercel.app
</span>

<div style="margin-top: 60px; padding: 25px; background: rgba(56, 189, 248, 0.15); border-radius: 12px; border: 1px solid rgba(56, 189, 248, 0.3);">
  <span style="color: #38bdf8; font-weight: 600;">Presented by:</span> bleeding_steel<br>
  <span style="color: #94a3b8;">DevOps Student | Bangladesh</span>
</div>