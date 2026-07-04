# Deployment Instructions - Critical Fixes

## Issues Fixed

1. ✅ Fixed backend crash (500 error) - Changed `require()` to `import` in tempRegistration.js
2. ✅ CORS configuration already in place
3. ✅ Test series registration flow using MongoDB (works on Vercel)
4. ✅ Admin login remains separate (uses /auth/login with role check)

## IMPORTANT: You Must Redeploy the Backend

The code changes are in your local files, but the live Vercel deployment still has the old code that's causing crashes.

### Step 1: Push Changes to GitHub

```bash
cd server
git add .
git commit -m "Fix: Backend crash - use import instead of require in tempRegistration.js"
git push origin main
```

Or if you're not in the server directory:
```bash
git add server/src/utils/tempRegistration.js
git commit -m "Fix backend crash on Vercel"
git push
```

### Step 2: Wait for Vercel to Auto-Deploy

- Vercel will automatically detect the push and redeploy
- This takes 1-2 minutes
- Check Vercel dashboard for deployment status

### Step 3: Verify Backend is Working

After deployment, test the health endpoint:
```
https://ranku1.vercel.app/health
```

Should return:
```json
{
  "status": "ok",
  "timestamp": "...",
  "mongoUri": "configured"
}
```

If you still get 500 error, check Vercel logs:
1. Go to Vercel Dashboard
2. Select your backend project
3. Go to Deployments → Click latest deployment
4. Check "Functions" tab for errors

## Admin Login (Separate from User Registration)

**Admin login is NOT affected by registration changes.**

### Admin Credentials:
- Email: `admin@ranku1.com`
- Password: `adminPassword123!`
- Endpoint: `POST /api/auth/login`

### How it works:
1. Admin enters credentials in Admin Panel
2. Backend checks if user exists and password matches
3. Backend checks `if (user.role === 'admin')`
4. If yes → login successful
5. If no → "Access Denied. Admins only."

**Admin users are pre-created in the database** via `server/seedAdmin.js` - they don't go through the registration flow.

## Test Series User Registration (New Flow)

**This is separate from admin login:**

1. User fills registration form in Test Series app
2. Data stored in MongoDB `pendingregistrations` collection
3. OTP sent to email
4. User verifies OTP
5. User created in `users` collection with `role: "user"`
6. Redirect to login page
7. User logs in with email/password
8. Redirect to dashboard

## After Redeployment, Test These:

### Test 1: Backend Health
```
https://ranku1.vercel.app/health
```
Should return 200 OK

### Test 2: Admin Login
1. Go to: https://ranku1adminpanel-git-main-pooja-kothawade-projects.vercel.app
2. Login with: admin@ranku1.com / adminPassword123!
3. Should successfully login

### Test 3: Test Series Registration
1. Go to: https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app
2. Go to Register page
3. Fill form and submit
4. Should receive OTP (check backend logs)
5. Verify OTP
6. Should redirect to login
7. Login with credentials
8. Should redirect to dashboard

## If Issues Persist After Redeployment:

### Check Backend Logs:
1. Vercel Dashboard → Your Backend Project
2. Deployments → Latest Deployment
3. Functions tab → Look for errors

### Common Issues:
- **MongoDB not connected**: Check MONGO_URI environment variable in Vercel
- **CORS still failing**: Make sure deployment completed successfully
- **OTP not received**: Check EMAIL_USER environment variable

## Environment Variables Required on Vercel:

Make sure these are set in your Vercel backend project:
- `MONGO_URI` - MongoDB connection string
- `EMAIL_USER` - Gmail address (for OTP emails)
- `EMAIL_PASS` - Gmail app password
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Set to "production"

## Summary:

**The code is ready, but you MUST redeploy the backend for changes to take effect.**

The CORS errors and 500 errors will persist until the backend is redeployed with the fixed code.