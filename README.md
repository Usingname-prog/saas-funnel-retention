# SaaS Funnel & Retention Explorer
AI-assisted educational portfolio project. Business question: where do signups fail to convert, and how does monthly activity change across signup cohorts and acquisition channels?

## Run
Node.js 22+, no npm dependencies. `npm test` runs unit tests; `npm run report` prints the reproducible JSON report. For the interactive dashboard, serve this directory with `python -m http.server 8000` and open http://localhost:8000. Python is optional serving infrastructure only.

## Data and architecture
A seeded JavaScript generator creates 600 fictitious accounts across January–June 2026. No external data or personal records are used. Generator → pure analytics functions → browser dashboard or JSON report. Channel and signup month are assigned deterministically; channel is not a causal driver. Activation and payment are simulated signup-month milestones; activity is simulated separately for subsequent months, including possible reactivation.

## Metrics
Signup-to-activation = activated / signups; activation-to-paid = paid / activated. Retention M0 is signup activity; Mn is the share of the original cohort active n calendar months later. Unobserved future months and empty denominators are null, not zero. The channel selector filters both funnel and cohorts.

## Example
600 signups, 446 activated (74.3%), 187 paid (41.9% of activated). January M1 activity retention is 50%. See docs/example-output.json. Investigate activation friction and early inactivity with real event data before recommending interventions; synthetic results do not establish business impact.

## Limitations and next steps
No event timestamps, subscription cancellations, revenue, causal inference, or actual customer records. Monthly activity retention is not subscription retention. Channel assignment is correlated with signup month; comparisons are illustrative only. Next steps: event-level SQL validation, balanced acquisition samples, accessibility and browser integration tests. No claim of deployed dashboard or professional experience.
