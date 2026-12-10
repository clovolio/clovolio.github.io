# Settings reference

Every setting is an environment variable in `.env`. The server checks them on start and stops with a list of every problem it found.

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | `file:/data/clovolio.db` | `postgres://user:pass@host:5432/clovolio` for Postgres |
| `ROOT_URL` | `http://localhost:3000` | Public URL; `https://` turns on secure cookies and HSTS |
| `HOST` / `PORT` | `0.0.0.0` / `3000` | Address and port the server listens on |
| `SESSION_SECRET` | required | 32 or more random characters |
| `TRUST_PROXY` | `false` | `true` behind one reverse proxy; a hop count or proxy CIDRs for more |
| `TZ` | `Asia/Jakarta` | Time zone for "which month is it" and reminders |
| `COINGECKO_API_KEY` | none | Free CoinGecko Demo key; without it, coin rates are typed by hand |
| `FIAT_RATES_PROVIDER` | `exchangerate-api-open` | `none` turns currency rate fetching off |
| `SMTP_URL` / `SMTP_FROM` | none | Invites and reminders by email |
| `AI_API_KEY` | none | Turns the optional AI monthly summary on |
| `AI_PROVIDER` | `openai` | `openai` (any OpenAI-compatible endpoint) or `anthropic` |
| `AI_MODEL` / `AI_BASE_URL` | per provider | Model and endpoint for the summary |
| `ENABLE_FEATURE_API_DOCS` | `false` | Serve OpenAPI docs at `/api/docs` |
| `RATE_LIMIT_PER_MINUTE` | `600` | API requests per minute per address; login has its own stricter limit |
| `LOG_LEVEL` | `info` | `fatal`, `error`, `warn`, `info`, `debug`, `trace` or `silent` |

`.env.example` in the repository lists them all with comments.
