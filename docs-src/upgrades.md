# Upgrades and recovery

## Upgrading

Read the [release notes](https://github.com/clovolio/clovolio/releases) for the new version first, and make a backup. With the `:1` tag, `pull` fetches the latest 1.x release; with a pinned tag, change it to the new version first.

```sh
git pull                     # newer compose files and docs
docker compose -f docker/docker-compose.yml pull
docker compose -f docker/docker-compose.yml up -d
```

Migrations run on start. Before they change an existing SQLite database, Clovolio writes a copy to `/data/backups/clovolio-before-<version>-<time>.db` and keeps the last three. With Postgres it logs a reminder to run `pg_dump` first. After a major upgrade, owners see a banner asking them to download a backup.

## Going back

To go back after a failed upgrade with SQLite:

1. Stop the container.
2. Copy the `clovolio-before-…` file over `/data/clovolio.db`.
3. Set the previous version's exact tag in the compose file, for example `:1.0.0`.
4. Start it.

## Recovering access

Run these inside the container:

```sh
# A new random password, printed once; the user's sessions end.
docker compose -f docker/docker-compose.yml exec clovolio clovolio reset-password you@example.com

# Turn off two-step login for someone who lost their phone and recovery codes.
docker compose -f docker/docker-compose.yml exec clovolio clovolio reset-totp you@example.com

# Add a member without email.
docker compose -f docker/docker-compose.yml exec clovolio clovolio create-user them@example.com --name Them
```
