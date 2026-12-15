# Official website — Vue 3 / Vite migration

Migration candidate; original page content and Bootstrap 3 / Swiper 4 / WOW animation are retained for visual compatibility. These legacy browser libraries still require a separate security and functionality review. Template map credentials were removed; configure an authorized HTTPS Baidu Maps script and real coordinates before enabling the map.

## Windows (Node.js 26)

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://127.0.0.1:8080. To build: `npm.cmd run build`; preview output: `npm.cmd run preview` (port 4173). Commit the generated package-lock.json after validating dependencies. No legacy OpenSSL flag is required.

## Docker

```sh
docker compose up -d --build
docker compose ps
```

Open http://127.0.0.1:8088. Optional SITE_BIND/SITE_PORT variables control the published address. The original master is unchanged. Validate navigation, mobile menu, slideshow, service detail, images, animations, browser console, npm audit and Docker build before merging.

