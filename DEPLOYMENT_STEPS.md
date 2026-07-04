# Step-by-Step Deployment Guide

## Current Status
✅ Code changes completed
✅ Variable naming conflict fixed
❌ Backend needs to be redeployed to Vercel

## Step 1: Commit and Push Changes to GitHub

### Open Git Bash or Terminal in the project folder and run:

```bash
# 1. Check status
git status

# 2. Add all changes
git add .

# 3. Commit changes
git commit -m "fix: resolve variable naming conflict and implement MongoDB-based registration"

# 4. Push to GitHub
git push origin main
```

**Note:** If you're on a different branch, replace `main` with your branch name.

---

## Step 2: Verify Vercel Auto-Deployment

1. Go to: https://vercel.com/pooja-kothawade-techpro/rankulserver
2. You should see a new deployment automatically triggered
3. Wait for deployment to complete (usually 1-2 minutes)
4. Check the deployment status - it should show "Ready"

---

## Step 3: Verify Environment Variables in Vercel

### Go to Vercel Dashboard → rankulserver project → Settings → Environment Variables

Make sure these are set:

#### Required Variables:
```
MONGO_URI = mongodb+srv://kothawadepooja25_db_user:Pooja%40123@cluster.kykxmj3.mongodb.net/TestDB
JWT_SECRET = your-secure-jwt-secret-key-here
NODE_ENV = production
```

#### Optional (for email OTP):
```
EMAIL_USER = your-email@gmail.com
EMAIL_PASS = your-app-password
```

#### Optional (for SMS OTP):
```
TWILIO_ACCOUNT_SID = your-twilio-sid
TWILIO_AUTH_TOKEN = your-twilio-token
```

**Important:** After adding/updating environment variables, you must **redeploy** for them to take effect.

---

## Step 4: Test the Backend

### After deployment completes, test the health endpoint:

1. Open browser and go to: https://ranku1.vercel.app/health
2. You should see a JSON response like:
```json
{
  "status": "ok",
  "timestamp": "2024-...",
  "mongoUri": "configured"
}
```

**If you still see 500 error:**
- Check Vercel logs (Deployments → Latest → Functions tab)
- Look for the actual error message
- Common issues:
  - MongoDB connection failed
  - Missing environment variables
  - Syntax errors in code

---

## Step 5: Test the Complete Flow

### Once /health returns 200 OK:

#### Test 1: Test Series Registration
1. Go to: https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app
2. Click "Register"
3. Fill in the form:
   - Name: Test User
   - Email: test123@example.com
   - Mobile: 9876543210
   - Password: test123
4. Click "Register"
5. **Check backend logs** for OTP (in simulation mode)
6. Enter OTP and verify
7. Should redirect to login page
8. Login with credentials
9. Should redirect to dashboard

#### Test 2: Admin Login (Separate Flow)
1. Go to: https://ranku1adminpanel-git-main-pooja-kothawade-projects.vercel.app
2. Use admin credentials:
   - Email: admin@ranku1.com
   - Password: adminPassword123!
3. Or use admin OTP login (mobile: 7058293263)

**Note:** Admin registration is NOT available in UI. Admin is created via seed script.

---

## Step 6: Verify Database

### Check MongoDB Atlas (https://cloud.mongodb.com/):

1. Go to your cluster
2. Click "Browse Collections"
3. Select "TestDB" database
4. You should see:
   - **users** collection - contains verified users
   - **pendingregistrations** collection - contains pending OTP verifications (auto-deleted after 10 minutes)

### After successful registration:
- User should appear in **users** collection with `isVerified: true`
- No entry in **pendingregistrations** (it's deleted after verification)

---

## Troubleshooting

### Issue 1: Still getting CORS errors
**Solution:** Backend hasn't been redeployed yet. Wait for Vercel deployment to complete.

### Issue 2: 500 error on /health
**Solution:** 
1. Check Vercel logs for the actual error
2. Common fixes:
   - Ensure MONGO_URI is set correctly
   - Ensure JWT_SECRET is set
   - Redeploy after adding environment variables

### Issue 3: OTP not received
**Solution:**
- Check backend logs for `[GMAIL SIMULATION]` message
- If not there, check if EMAIL_USER is configured
- OTP is logged to console in simulation mode

### Issue 4: User not created after OTP verification
**Solution:**
- Check if pendingregistrations collection exists
- Check if OTP has expired (10 minutes)
- Check backend logs for errors

---

## Quick Deployment Checklist

- [ ] Git commit and push changes
- [ ] Wait for Vercel auto-deployment
- [ ] Verify /health endpoint returns 200 OK
- [ ] Test registration flow
- [ ] Test login flow
- [ ] Verify user appears in MongoDB
- [ ] Test admin login (separate from user login)

---

## Important Notes

1. **Two Separate Login Systems:**
   - **Test Series Users:** Register via UI, verify OTP, login with email/password
   - **Admin:** Pre-created, login with credentials or OTP (no registration UI)

2. **Temporary Storage:**
   - Uses MongoDB `pendingregistrations` collection
   - Auto-deleted after 10 minutes (TTL index)
   - Works on Vercel (persistent storage)

3. **CORS:**
   - Backend now allows all frontend origins
   - Must redeploy backend for CORS changes to take effect

4. **Environment Variables:**
   - Set in Vercel dashboard
   - Must redeploy after changes
   - Never commit .env files to Git

---

## Next Steps After Successful Deployment

1. ✅ Test complete registration flow
2. ✅ Test login flow
3. ✅ Verify database entries
4. ✅ Test admin login
5. ✅ Clean up documentation files (optional):
   - Delete HOW_TO_TEST.md
   - Delete TEST_SERIES_REGISTRATION_FLOW.md
   - Delete DEPLOYMENT_GUIDE.md
   - Delete DEPLOY_INSTRUCTIONS.md
   - Delete CRITICAL_FIXES_SUMMARY.md

---

## Support

If you encounter issues:
1. Check Vercel logs first
2. Check MongoDB connection
3. Verify environment variables
4. Ensure all projects are deployed:
   - rankulserver (backend)
   - rankultestseries (test series frontend)
   - rankuladminpanel (admin frontend)