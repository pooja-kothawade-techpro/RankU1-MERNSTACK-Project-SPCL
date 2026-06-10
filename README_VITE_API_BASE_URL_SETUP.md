# VITE_API_BASE_URL setup

## Why this is needed
The frontends (`adminPanel` and `testSeries`) call backend endpoints like:

- `POST {VITE_API_BASE_URL}/auth/login`
- `POST {VITE_API_BASE_URL}/auth/register`

If `VITE_API_BASE_URL` is missing, the code now intentionally **throws** instead of silently using `http://localhost:5000/api`.

## What to set
Create/update these files:

- `adminPanel/.env.production`
- `testSeries/.env.production`

Set:

```env
VITE_API_BASE_URL=https://YOUR_BACKEND_DOMAIN/api
```

✅ IMPORTANT: include `/api` in the value.

## Next steps
1. Replace `YOUR_BACKEND_DOMAIN` with your deployed backend hostname.
2. Restart/build the frontends.

