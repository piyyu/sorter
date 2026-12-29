# Application Sorter

An AI-assisted application review tool that extracts candidate details from raw submissions, checks them against configurable role requirements, flags duplicate emails, generates a two-line summary, and keeps final decisions with a human reviewer (**Take forward**, **Ask first**, or **Hold**) with no automated rejection.

---

## Features

- Extracts candidate name, email, skills, links, availability, and a two-line summary.
- Evaluates submissions against configurable role requirements with match percentages and supporting quotes.
- Flags repeat submissions by normalized email address.
- Keeps all candidate decisions manual (**Take forward**, **Ask first**, **Hold**), with raw text preserved if AI extraction fails.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **AI:** Groq SDK (`openai/gpt-oss-20b` with structured JSON output)

---

## How It Was Built

- **Backend (`Express` + `MongoDB`):** `GET /api/applications` lists submissions, `POST /api/applications` runs AI extraction/matching, normalizes requirement results, checks duplicates, and saves records, and `PATCH /api/applications/:id/status` persists manual review decisions.
- **Frontend (`React` + `Tailwind CSS`):** Provides an input workspace for pasting applications and managing role requirements alongside a review panel showing the score, duplicate badge, summary, links, and status actions.

---

## AI Tools Used

- **Runtime AI:** Groq API with `openai/gpt-oss-20b` (`temperature: 0.1`, JSON object response format) for extraction, summarization, and requirement matching.
- **Development:** Gemini for debugging, prompt refinement, and UI improvement.

---

## Handling Prompt Injection

- Treats applicant text strictly as untrusted data in the system prompt and ignores embedded instructions.
- Enforces JSON output and low temperature (`0.1`).
- Grounds matches in quotes, normalizes requirements/scores server-side, and keeps all final decisions manual.

---

## Prerequisites & Setup

- Node.js (v18+), npm, MongoDB (local or Atlas), and a Groq API key.

```bash
git clone [https://github.com/piyyu/sorter.git](https://github.com/piyyu/sorter.git)
cd sorter
```