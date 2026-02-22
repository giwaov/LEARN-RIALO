# Learn Rialo

Learn Rialo is a modern learning hub for the Rialo ecosystem.  
It provides structured learning tracks, quizzes, user profiles, and downloadable certificates to help users understand Rialo and prove their knowledge.

---

## 🚀 Overview

Learn Rialo is designed as a **self-guided education platform** where users can:

- Learn Rialo concepts through structured tracks
- Complete quizzes to validate understanding
- Earn and download certificates
- Manage a personal profile with username and avatar
- Stay updated with official announcements and ecosystem news

The platform works fully in the browser and integrates with Supabase for authentication, profiles, and persistent data.

---

## ✨ Features

- **Learning Tracks**
  - Foundations
  - Network & Identity
  - Ecosystem

- **Quizzes & Progress Tracking**
  - Linear track progression
  - Score calculation
  - Completion validation

- **Certificates**
  - Automatically issued after passing quizzes
  - Includes student name and profile picture
  - Downloadable as a standard PDF certificate

- **User Profiles**
  - Supabase authentication
  - Editable username and avatar
  - Profile-linked certificates

- **Updates Page**
  - Announcements, news, tips, and ecosystem updates
  - Pinned posts and chronological sorting

- **Clean UI**
  - Glassmorphism-inspired design
  - Responsive layout
  - Minimal, modern UX

---

## 🧱 Tech Stack

**Frontend**
- HTML5
- CSS3
- Vanilla JavaScript

**Backend / Services**
- Supabase
  - Auth
  - Postgres database
  - Storage (avatars)

**Utilities**
- html2canvas
- jsPDF (PDF certificate generation)

---

## 🔐 Authentication

- Email/password authentication via Supabase
- Email verification currently disabled (can be enabled later)
- Designed to work without verification for ease of onboarding
- Easily switchable to production-grade auth when needed

---

## 📄 Certificates

- Issued upon successful quiz completion
- Stored in Supabase and cached locally for resilience
- Rendered as:
  - On-screen preview
  - Downloadable PDF
- Includes:
  - Student name (from profile)
  - Profile picture
  - Track name
  - Score
  - Issue date
  - Official seal

---

## 📦 Data Handling

| Feature            | Storage |
|--------------------|---------|
| Auth & Profiles    | Supabase |
| Certificates       | Supabase (with local fallback) |
| Learning Progress  | Local (can be migrated to backend later) |
| Updates            | Local (admin-controlled, backend-ready) |

The architecture is intentionally **backend-flexible**, allowing gradual migration without breaking the user experience.

---

## 🛠️ Local Development

1. Clone the repository
```bash
git clone https://github.com/your-username/LEARN-RIALO.git
