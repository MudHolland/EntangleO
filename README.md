# EntangleO

Marketing site for EntangleO — a unified execution platform for applications, services and artificial intelligence.

## Pages

- `/` — homepage, with product preview and Pioneers interest registration
- `/developers` — first-meeting page for developers

## Development server

```bash
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production files are written to `dist/entangleo/browser`.

## Hostinger

1. Upload the contents of `dist/entangleo/browser` to `public_html`, including `.htaccess` and the `api` folder.
   Parked domains `entangleo.nl`, `www.entangleo.nl`, `entangleo.eu` and `www.entangleo.eu` redirect to `https://entangleo.com`.
2. Copy `server/mail-config.example.php` to `mail-config.php`.
3. Put the `info@entangleo.com` mailbox password in that file.
4. Upload `mail-config.php` one level above `public_html`, so it is not publicly reachable.

The interest form posts to `/api/register-interest.php`. That script sends two messages from `info@entangleo.com`: one to `info@entangleo.com`, and one to the address entered in the Email field.

`mail-config.php` is gitignored. Do not commit the mailbox password.

`ng serve` does not run PHP, so local form submits will fail until the site is on Hostinger.
