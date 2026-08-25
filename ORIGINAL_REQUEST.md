# Original User Request

## Initial Request — 2026-08-25T16:28:24Z

Develop and execute a comprehensive end-to-end automated testing, clinical verification, and diagnostic benchmark suite for the Medhamind AI Mental Health platform, validating crisis detection reliability, CBT cognitive restructuring, 3D Pranayama breathing, and Python NLP backend accuracy.

Working directory: /home/nexus/Medhamind
Integrity mode: demo

## Requirements

### R1. Clinical Scenario & Emergency Triage Verification

Verify that emergency crisis detection reliably triggers 24/7 hotline interventions (Tele-MANAS, KIRAN, 988) across varied suicide, self-harm, and severe distress phrasing in English, Hindi, and Hinglish without false negatives.

### R2. End-to-End Playwright UI Test Suite

Implement and execute automated end-to-end tests covering the full user flow: chat streaming, 3D Breathing Pacer phase transitions (Inhale/Hold/Exhale/Rest for Sama Vritti, 4-7-8, and Box breathing), CBT Thought Record rendering, Emergency Crisis Modal triggers, and document artifact generation.

### R3. Python NLP Engine & Diagnostic Benchmark

Create a comprehensive test suite (pytest) for the Python NLP backend verifying sentiment analysis, emotion classification, cognitive distortion detection accuracy, and FastAPI /analyze and /reframing API endpoints.

## Acceptance Criteria

### Clinical Safety & Crisis Triage

- [ ] Automated crisis detection achieves 100% trigger rate across a benchmark of 15+ varied crisis test prompts.
- [ ] Emergency Hotline card displays correct Indian national helplines (Tele-MANAS 14416, KIRAN 1800-599-0019) and 1-click dial/SMS links.

### Frontend & E2E Interaction

- [ ] All Playwright E2E tests execute and pass cleanly across chat, breathing orb, and crisis modal flows.
- [ ] 3D Breathing Pacer cycles through all configured phases (Sama Vritti 4-4-4-4, 4-7-8, Calm) and updates countdown timers accurately.
- [ ] TypeScript compilation (tsc --noEmit) passes with 0 errors.

### Backend Python NLP Diagnostic

- [ ] Pytest suite validates all cognitive distortion rules and emotion detection categories.
- [ ] FastAPI /analyze and /reframing endpoints return structured JSON responses matching schema specifications within 200ms.
