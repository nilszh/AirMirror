# AirMirror website

A static site in `public/`, served by nginx. No external fonts, scripts, cookies or trackers. English is at
`/`, German at `/de/`; keep both pages in step when you change the text.

## Run it on the server

```bash
git clone https://github.com/nilszh/AirMirror.git
cd AirMirror/website
cp .env.example .env
nano .env                # your details for the legal notice and privacy page
docker compose up -d
```

Your name and address stay in `.env` on the server; git ignores that file. After changing it, run `docker compose up -d`.
Without a `.env` the site doesn't start, so it never goes online without a legal notice.

To see how long Nginx Proxy Manager keeps its logs (`LEGAL_LOG_DAYS`), look at `rotate` in:

```bash
docker exec <npm-container> cat /etc/logrotate.d/nginx-proxy-manager
```

The texts are a starting point, not legal advice.

Test without a domain: `http://<server-ip>:8100`. If the port is taken: `WEB_PORT=8120 docker compose up -d`.

Update: `git pull && docker compose up -d --force-recreate`.

## Nginx Proxy Manager settings

First point the domain's A record (and AAAA record for IPv6) to the server. Then open NPM
(`http://<server-ip>:81`): **Hosts → Proxy Hosts → Add Proxy Host**.

**Details**

| Field | Value |
|---|---|
| Domain Names | your domain, e.g. `airmirror.example.com` |
| Scheme | `http` |
| Forward Hostname / IP | `airmirror-web` |
| Forward Port | `80` (the container port, not 8100) |
| Cache Assets | off |
| Block Common Exploits | on |
| Websockets Support | off |
| Access List | Publicly Accessible |

**SSL**

| Field | Value |
|---|---|
| SSL Certificate | Request a new SSL Certificate (Let's Encrypt) |
| Force SSL | on |
| HTTP/2 Support | on |
| HSTS Enabled | only once HTTPS works reliably |
| HSTS Subdomains | off |

Leave **Advanced** empty. `nginx.conf` already sets the security headers.

Once the domain works, delete the two `ports` lines in `docker-compose.yml` and run `docker compose up -d`. The site is
then only reachable through NPM.

## Troubleshooting

- **502 Bad Gateway:** NPM can't reach the container. `docker network inspect nginx-proxy-manager` must list both NPM
  and `airmirror-web-web-1`.
- **`network nginx-proxy-manager ... could not be found`:** the NPM stack isn't running, or its network has another name
  (`docker network ls`).
- **No certificate:** the domain must point to the server, and port 80 must be reachable from the internet.
