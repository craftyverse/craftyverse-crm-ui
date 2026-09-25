# Craftyverse CRM UI

Minimal React, TypeScript, Vite, and SCSS application scaffold.

## Development

```sh
pnpm install
pnpm dev
```

Set `VITE_DOCUMENT_UPLOAD_BUCKET_NAME` in `.env.local` to the S3 bucket for institution logos. Uploads are disabled until a bucket is configured.

The development server runs on http://localhost:5174.

## Icons

Add source SVGs to `extras/icons`, then regenerate the sprite and typed icon names:

```sh
pnpm build:icons
```

Render generated icons with `CrmIcon` inside `IconProvider`.
