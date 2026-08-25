# Medhamind 🧠 — AI-Powered Mental Health Support System

**Medhamind** is a compassionate, evidence-based AI companion designed to provide **preliminary counseling, mental health psychoeducation, CBT thought reframing, guided somatic grounding, and emergency crisis intervention**.

---

## 🌟 Key Features

### 1. 🛡️ Clinical Safety & Emergency Crisis Intervention
- **Automated Crisis Detection:** Recognizes acute distress, self-harm, or suicidal ideation and immediately presents direct crisis lifelines.
- **Global 24/7 Hotlines Directory:** 
  - **United States:** 988 Suicide & Crisis Lifeline, Crisis Text Line (Text HOME to 741741), The Trevor Project.
  - **India:** Tele-MANAS (14416), KIRAN (1800-599-0019), Vandrevala Foundation.
  - **United Kingdom:** NHS 111 / 999, Samaritans (116 123), Shout (85258).
  - **Canada:** 988 Suicide Crisis Helpline.
  - **Australia:** Lifeline (13 11 14), Beyond Blue.
  - **International:** Befrienders Worldwide, IASP Directory.
- **One-Click Emergency Call & Text:** Direct links for immediate phone connection.

### 2. 🧠 Evidence-Based Preliminary Counseling
- **Cognitive Behavioral Therapy (CBT):** Identifies cognitive distortions (Catastrophizing, All-or-Nothing thinking, Mind Reading, Emotional Reasoning) and guides structured cognitive restructuring.
- **Dialectical Behavior Therapy (DBT):** Distress tolerance skills (TIPP, STOP) for breaking panic spirals.
- **Acceptance & Commitment Therapy (ACT):** Emotional validation, psychological flexibility, and values-oriented coping.

### 3. 🌬️ 3D Somatic Grounding & Relaxation Orb
- **Interactive Visual Breathing Pacer:** Real-time guided breathing animation supporting:
  - **4-7-8 Relaxing Breath** (for acute anxiety and sleep induction).
  - **Box Breathing (4-4-4-4)** (for nervous system stabilization).
  - **5-4-3-2-1 Sensory Grounding** (for panic attacks and dissociation).

### 4. 📝 Interactive Wellness Artifacts
- **CBT Thought Records & Restructuring Cards:** Live interactive cards logging triggers, automatic thoughts, and reframed perspectives.
- **Stanley-Brown Safety Plans:** Step-by-step personalized crisis stabilization plans.
- **Mood & Habit Trackers:** Exportable CSVs and structured reflection notes.

---

## 🛠️ Architecture & Tech Stack

- **Framework:** Next.js 16 App Router + React 19 RC
- **Styling & UI:** Tailwind CSS v4, Radix UI primitives, Framer Motion
- **AI Streaming:** Vercel AI SDK 5.0 (`streamText`, `streamObject`), TokenLens usage attribution
- **RAG & Knowledge Base:** Comprehensive in-memory semantic mental health directory (`lib/ai/knowledge-base.ts`)
- **Database:** PostgreSQL (Neon / serverless Postgres) + Drizzle ORM
- **Authentication:** Auth.js v5 with bcrypt password hashing + zero-friction guest sessions
- **Storage:** Vercel Blob for multimodal attachment processing

---

## 🚀 Running Locally

1. Clone and install dependencies:
```bash
pnpm install
```

2. Configure environment variables in `.env.local`:
```env
AUTH_SECRET=your_auth_secret_here
AI_GATEWAY_API_KEY=your_ai_gateway_or_provider_key
POSTGRES_URL=your_postgres_database_url
BLOB_READ_WRITE_TOKEN=your_blob_token
```

3. Run migrations and start the development server:
```bash
pnpm db:migrate
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to start your session.
