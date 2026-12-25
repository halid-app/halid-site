# halid-site

The website for [Halid](https://github.com/halid-app/halid): the home page, the
download page and the guides. Built with Astro and Starlight, served by Caddy in
a container.

## Where the content comes from

- **The guides** are the app repo's `docs/guide/*.md` and `docs/cameras.md`.
  `scripts/sync.mjs` copies them in before every build, so they are edited in the
  app repo only. `src/content/docs/guides/` is generated and not committed.
- **The download links** name the files of Halid's latest GitHub release.
  `scripts/sync.mjs` asks GitHub for it and saves it in `src/data/release.json`;
  if GitHub can't be reached, the saved one is used. Rebuild after a release.
- **The photos** in `public/img/` are frames converted with Halid, with the
  camera previews of their negatives.

## Run it

In a container, next to a checkout of the app repo at `../halid`:

```sh
docker compose up -d --build          # http://127.0.0.1:8080
HALID_SITE_PORT=18080 docker compose up -d --build
SITE_URL=http://localhost:8080 docker compose up -d --build   # canonical links default to https://gethalid.com
```

Without a container: `npm ci`, then `npm run dev` (set `HALID_REPO` if the app
repo isn't at `../halid`).

The container runs read-only, with no capabilities, and listens on localhost
only. Point a reverse proxy or a Cloudflare Tunnel at it.

`prototype/` is the design prototype the pages were built from, and `docs/` the
project's brief, strategy, journey and wireframes.

## On the NAS

`deploy/nas/compose.yaml` runs the site behind a Cloudflare Tunnel, with no
ports open. It's a Portainer stack built from this repository: Portainer clones
it, and the build downloads the app's guides as a tarball, since the NAS has no
git. The tunnel's token is the stack's `TUNNEL_TOKEN` environment variable.
