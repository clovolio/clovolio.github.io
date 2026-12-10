# HTTPS and proxies

Clovolio holds your full financial picture. Do not expose it over plain `http://` beyond your own machine: owners see a warning banner when `ROOT_URL` is `http://` and not localhost.

Set these in `.env`, then restart:

```sh
ROOT_URL=https://money.example.com   # the address people type; used in emails and links
TRUST_PROXY=true                     # one proxy in front; use a number for a chain of proxies
```

With an `https://` `ROOT_URL`, cookies are marked `Secure` and HSTS is sent.

![Diagram: browser to reverse proxy over HTTPS, proxy to Clovolio on 127.0.0.1:3000, Clovolio to SQLite or Postgres, and outbound calls only for prices and the AI summary](/assets/docs/proxy.svg?v=2 "How a request reaches Clovolio.")

When a proxy is in front, publish the port on localhost only (`127.0.0.1:3000:3000`) so the app is not reachable around the proxy.

## Caddy

Caddy gets certificates automatically.

```caddyfile
money.example.com {
	reverse_proxy 127.0.0.1:3000
}
```

## Nginx

```nginx
server {
    listen 443 ssl http2;
    server_name money.example.com;
    ssl_certificate     /etc/letsencrypt/live/money.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/money.example.com/privkey.pem;
    client_max_body_size 16m;   # backups and spreadsheet imports

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
    }
}
```

## Traefik

Add these labels to the `clovolio` service:

```yaml
labels:
  - traefik.enable=true
  - traefik.http.routers.clovolio.rule=Host(`money.example.com`)
  - traefik.http.routers.clovolio.entrypoints=websecure
  - traefik.http.routers.clovolio.tls.certresolver=letsencrypt
  - traefik.http.services.clovolio.loadbalancer.server.port=3000
```
