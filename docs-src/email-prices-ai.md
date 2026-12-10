# Email, prices and AI

## Email and reminders

Invites and reminders go out by email when `SMTP_URL` and `SMTP_FROM` are set:

```sh
SMTP_URL=smtps://user:password@smtp.example.com:465
SMTP_FROM="Clovolio <clovolio@example.com>"
```

Without SMTP, invites give you a one-time link to share, and reminders use web push only. For push, install the app and turn on notifications in Settings; push needs HTTPS.

Reminders follow `TZ` (default `Asia/Jakarta`): the monthly check-in on the 1st at 08:00 and the weekly goal reminder on Sunday at 19:00.

## Prices

- **Coins** need a free CoinGecko Demo key in `COINGECKO_API_KEY`. Without it, type rates by hand in the check-in. Prices refresh at most every 30 minutes, and only while the app is in use.
- **Currencies** come from ExchangeRate-API's open endpoint daily. Past months use ECB reference rates (Frankfurter).
- **Gold** per gram and per troy ounce follows PAXG.

Manual rates always override fetched ones.

## AI monthly summary

The summary is off unless `AI_API_KEY` is set, and each owner turns it on in Settings, where the exact payload is shown first. `AI_PROVIDER` picks the API:

- `openai` (default): any OpenAI-compatible chat endpoint, such as OpenAI, Ollama or LM Studio, set with `AI_BASE_URL` and `AI_MODEL`.
- `anthropic`: the Anthropic Messages API. `AI_MODEL` defaults to `claude-sonnet-5-5`; `AI_BASE_URL` is only needed for a proxy.

## Outbound calls

Prices and the optional AI summary are the only outbound calls. There is no telemetry.
