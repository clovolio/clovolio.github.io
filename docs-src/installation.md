# Installation

Clovolio runs as one Docker container. This page gets it running; [HTTPS and proxies](/docs/https/) makes it safe to reach over a network.

## Requirements

- A Linux host with Docker and Docker Compose v2.24 or newer.
- 1 vCPU and 1 GB of RAM is enough; a Raspberry Pi 4 works.
- `linux/amd64` or `linux/arm64`. 32-bit `arm/v7` is not supported.

Run a single instance. Background jobs (prices, reminders, cleanup) run inside the server process, so never run two copies against the same database.

## Install

```sh
git clone https://github.com/clovolio/clovolio.git && cd clovolio
cp .env.example .env
openssl rand -hex 32        # paste the result as SESSION_SECRET in .env
docker compose -f docker/docker-compose.yml up -d
```

Open `http://<server>:3000` and complete **Setup**. The first account becomes the owner, and setup locks itself as soon as one account exists.

Keep `SESSION_SECRET` safe and never change it. It signs sessions and encrypts two-step login secrets: a new value logs everyone out and stops two-step codes from working.

## Which version you run

The compose files use `ghcr.io/clovolio/clovolio:1`, which follows the latest 1.x release. To stay on an exact version, change the tag to one from the [releases page](https://github.com/clovolio/clovolio/releases), for example `ghcr.io/clovolio/clovolio:1.0.0`. **Settings → Server** shows the version you are running.

## Verify the image

Release images are signed in GitHub Actions with keyless cosign. With cosign 3 or newer:

```sh
cosign verify ghcr.io/clovolio/clovolio:1.0.0 \
  --certificate-identity-regexp '^https://github\.com/clovolio/clovolio/\.github/workflows/release\.yml@refs/tags/v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

This step is optional.

## SQLite or Postgres

SQLite is the default. It keeps everything in one file in the `clovolio-data` volume and suits a household. To use Postgres 17 instead, set `POSTGRES_PASSWORD` in `.env` and start `docker/docker-compose.postgres.yml`. Both run the same migrations on start.

## Build from source

To build the image from your own checkout, for changes of your own:

```sh
docker compose -f docker/docker-compose.build.yml up -d --build
```
