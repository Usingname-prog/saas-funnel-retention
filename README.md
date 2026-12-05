# SaaS Funnel & Retention Explorer

This AI-assisted portfolio project shows where users drop out of a signup funnel and how monthly activity changes across signup cohorts and acquisition channels.

## Installation and usage

Use Node.js 22 or later. The project has no npm dependencies.

- Run `npm run report` to print the reproducible JSON report.
- To view the interactive dashboard, serve the repository directory with a local HTTP server such as `python -m http.server 8000` and open <http://localhost:8000>.

## Data and architecture

A seeded JavaScript generator creates 600 fictitious accounts across January–June 2026. The generator and metrics are in [analytics.mjs](src/analytics.mjs). Both the [browser dashboard](index.html) and the [JSON report](src/report.mjs) use the same analysis functions. Channel and signup month are assigned deterministically; channel is not a causal driver. Activation and payment are simulated signup-month milestones; activity is simulated separately for subsequent months, including possible reactivation.

## Metrics

Signup-to-activation divides activated accounts by signups. Activation-to-paid divides paid accounts by activations. M0 records signup activity, and Mn is the share of the original cohort active n calendar months later. Unobserved future months and rates with empty denominators are represented by JSON `null` and an em dash in the dashboard. The channel selector filters both views.

## Example results

600 signups, 446 activated (74.3%), 187 paid (41.9% of activated). January M1 activity retention is 50%. See the [example JSON report](docs/example-output.json). Investigate activation friction and early inactivity with real event data before recommending interventions; synthetic results do not establish business impact.

## Limitations and future improvements

No event timestamps, subscription cancellations, revenue, causal inference, or actual customer records. Monthly activity retention is not subscription retention. Channel assignment is correlated with signup month; comparisons are illustrative only. Next steps: event-level SQL validation, balanced acquisition samples, accessibility and browser integration tests.

## Testing

Run `npm test`. [The Node.js tests](tests/analytics.test.mjs) check deterministic generation, funnel denominators, cohort retention and handling of empty inputs. [GitHub Actions](.github/workflows/tests.yml) runs the tests and regenerates the JSON report.
