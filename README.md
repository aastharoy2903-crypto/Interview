# Hiring Signal Board

An evidence-first hiring workspace **concept**, built as a portfolio prototype. It links competency → interview question → observation → evidence → gap → next action, and keeps the decision with people.

**No AI model is connected. All candidates, companies, quotes and figures are fictional.**

## What works (in the browser, this session only)
- Moving between pages, searching, and opening roles and candidates
- Comparing up to 4 candidates by documented evidence coverage
- Adding roles, scorecards, follow-up questions and written decision rationale
- Marking sample insights as accepted, dismissed or flagged
- Some counts and coverage views calculated from the sample records

## What is simulated or fixed
| Feature | Actual behaviour |
|---|---|
| Load Sample Competencies | Waits 0.9 s and loads one hard-coded Growth PM framework, whatever you type |
| Sample Evidence Summary | Pre-written insights stored in `src/data/mockData.ts` |
| Interview quotes | Written for the demo; there are no transcripts or transcription |
| Overview and Process Insights figures | Several are hard-coded (funnel, agreement rate, days to offer, 100% audit figure) |
| Decision prompts | Simple rules over sample data, plus some fixed text |
| Personas | A display switch, not authentication or permissions |
| Settings controls | Not wired to the rest of the app |
| Storage and audit log | In memory; everything resets on refresh |

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run build
```
No API key is needed.

## Intended product workflow (not validated)
1. A hiring manager defines competencies and matching interview questions.
2. Interviewers record observations and supporting evidence.
3. The team sees gaps and disagreements and chooses a follow-up.
4. A person records the decision and the reason.

Guardrails: no candidate ranking, no overall quality score, no automated decisions. Evidence coverage measures documentation completeness, not candidate quality.

## Not yet done
No user interviews, usability tests, hiring outcomes, backend or AI evaluation.
