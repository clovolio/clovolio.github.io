# Backups and data

## Backups

Use **Settings → Backup and restore**. A backup is one JSON file with every table, encrypted by default with a passphrase (AES-256-GCM, with the key derived from the passphrase through Argon2id). It never contains password hashes, two-step secrets, sessions, invites or push subscriptions.

Without the passphrase the file cannot be restored, so keep the passphrase in a password manager.

From the command line, for a cron job:

```sh
docker compose -f docker/docker-compose.yml exec -e CLOVOLIO_BACKUP_PASSPHRASE='...' clovolio \
  clovolio backup --out /data/backup.json.enc
docker compose -f docker/docker-compose.yml cp clovolio:/data/backup.json.enc ./
```

## Restore

```sh
docker compose -f docker/docker-compose.yml exec -e CLOVOLIO_BACKUP_PASSPHRASE='...' clovolio \
  clovolio restore /data/backup.json.enc --mode merge
```

| Mode | What it does |
| --- | --- |
| merge | Adds what is new; where a record exists on both sides, the newer one wins. |
| replace | Wipes this server's data first, then loads the file. |

Keep backups off the server: another disk, or cloud storage (they are encrypted). With Postgres you can also use `pg_dump` for whole-database backups.

## Data at rest

Clovolio does not encrypt the database file itself. Protect it at the host:

- Put Docker volumes on an encrypted disk (LUKS on Linux, FileVault or BitLocker elsewhere).
- The container runs as the non-root user `clovolio`, with the volume mounted at `/data`. If you bind-mount a host folder instead of a named volume, make it owned by that user and readable only by it (`chmod 700`).
- Keep `.env` readable only by you (`chmod 600 .env`): it holds the session secret and API keys.
