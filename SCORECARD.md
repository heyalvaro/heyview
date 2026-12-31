# Automation Readiness Scorecard

Unlisted pages: `/scorecard` and `/es/scorecard`.

Submissions are stored in the Cloudflare KV namespace bound as `SCORECARD_KV`, one key per submission: `submission:<timestamp>:<id>`. If the binding is missing, the Pages Function logs the full submission as `scorecard-submission` in Cloudflare logs and still returns the on-screen result.

## Environment variables and bindings

Set these on the Cloudflare Pages project, for Production and Preview.

| Name | Kind | Required to | Notes |
|---|---|---|---|
| `SCORECARD_KV` | KV binding | Let the owner browse stored submissions | Create a KV namespace and bind it to the Pages project |
| `RESEND_API_KEY` | Secret | Send email | Resend account and API key |
| `SCORECARD_FROM_EMAIL` | Variable | Send email | Must be a sender Resend has verified, for example `HeyView <reports@your-domain>` |
| `SCORECARD_OWNER_EMAIL` | Variable | Notify the owner | Inbox that should receive each submission |
| `LLM_API_KEY` | Secret | AI-written reports | OpenAI-compatible API key |
| `LLM_API_URL` | Variable | Optional | Defaults to `https://api.openai.com/v1/chat/completions` |
| `LLM_MODEL` | Variable | Optional | Defaults to `gpt-4o-mini` |
| `TURNSTILE_SECRET_KEY` | Secret | Optional spam check | Cloudflare Turnstile secret |
| `PUBLIC_TURNSTILE_SITE_KEY` | Variable | Optional spam check | Public Turnstile site key |

If email or AI keys are missing, the form still scores the answers, shows the result, and uses a templated report.
