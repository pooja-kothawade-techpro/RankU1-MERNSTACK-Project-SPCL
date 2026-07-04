# Deployment Instructions for RankU1

## Current Issue
Backend is returning 500 error on `/health` endpoint, which means:
- Server is crashing during initialization
- CORS headers are not being sent
- All API requests are failing

## Root Cause
The server needs to be redeployed with the latest code changes. The CORS configuration and MongoDB connection fixes are in the code, but they need to be deployed to Vercel.

## Step-by-Step Deployment

### 1. Verify Local Changes
Make sure these files have been updated:
- ✅ `server/src/app.js` - CORS configuration
- ✅ `server/server.js` - DB connection fix
- ✅ `server/src/controllers/authController.js` - Registration flow
- ✅ `server/src/utils/tempRegistration.js` - MongoDB storage
- ✅ `server/src/models/pendingRegistrationModel.js` - New model

### 2. Commit and Push to GitHub
```bash
cd server
git add .
git commit -m "Fix: MongoDB connection, CORS, and registration flow"
git push
```

Or if you're not using Git:
```bash
# Use Vercel CLI
vercel --prod
```

### 3. Verify Vercel Environment Variables

Go to Vercel Dashboard → ranku1 (or rankulserver) project → Settings → Environment Variables

**Required Variables:**
```
MONGO_URI = mongodb+srv://kothawadepooja25_db_user:Pooja%40123@cluster.kykxmj3.mongodb.net/TestDB
NODE_ENV = production
JWT_SECRET = your-secret-key-here
EMAIL_USER = your-email@gmail.com (optional, for OTP emails)
```

**Important:** Make sure these are set for **Production** environment, not just Preview/Development.

### 4. Redeploy Backend

**Option A: Via Git (Recommended)**
```bash
git push origin main
# Vercel will automatically redeploy
```

**Option B: Via Vercel CLI**
```bash
cd server
vercel --prod
```

**Option C: Via Vercel Dashboard**
1. Go to Vercel Dashboard
2. Select your backend project (ranku1 or rankulserver)
3. Go to "Deployments" tab
4. Click "Redeploy" on the latest deployment

### 5. Wait for Deployment
- Deployment takes ~1-2 minutes
- Watch the deployment logs for errors
- Look for "Server running on port" message

### 6. Test Backend Health
After deployment, test the health endpoint:
```
https://ranku1.vercel.app/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-...",
  "mongoUri": "configured"
}
```

If you still get 500 error, check Vercel logs:
1. Vercel Dashboard → Your project → Deployments
2. Click on latest deployment
3. Click "Functions" tab
4. Look for error messages

### 7. Test CORS

Once /health returns 200 OK, test CORS:

**Browser Console Test:**
```javascript
fetch('https://ranku1.vercel.app/api/auth/register', {
  method: 'OPTIONS'
}).then(r => console.log('CORS headers:', r.headers))
```

**Or test from frontend:**
- Open https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app
- Open browser console
- Try to register a user
- Should no longer show CORS error

## Common Issues and Solutions

### Issue 1: 500 Error on /health
**Cause:** MongoDB connection failing or server not starting properly

**Solution:**
1. Check Vercel logs for specific error
2. Verify MONGO_URI is correct
3. Make sure MongoDB Atlas allows connections from Vercel IPs (0.0.0.0/0)

### Issue 2: CORS Error Persists
**Cause:** Backend not redeployed or CORS config not updated

**Solution:**
1. Verify `server/src/app.js` has the correct allowedOrigins
2. Redeploy backend
3. Clear browser cache and try again

### Issue 3: MongoDB Connection Error
**Cause:** MongoDB Atlas network access or credentials

**Solution:**
1. Go to MongoDB Atlas
2. Network Access → Add IP Address → 0.0.0.0/0 (allow all)
3. Verify username/password in connection string
4. Check database user has read/write permissions

### Issue 4: Function Timeout
**Cause:** MongoDB connection taking too long in cold start

**Solution:**
- This is normal for serverless functions
- First request may be slow (5-10 seconds)
- Subsequent requests will be fast
- Consider upgrading Vercel plan for better performance

## Verification Checklist

After deployment, verify:

- [ ] `https://ranku1.vercel.app/health` returns 200 OK
- [ ] No CORS errors in browser console
- [ ] TestSeries registration works
- [ ] TestSeries login works
- [ ] Admin panel can login
- [ ] MongoDB connections working (check Vercel logs)

## Admin Login Credentials

**Email:** admin@ranku1.com  
**Password:** adminPassword123!

**Note:** Admin registration is NOT available in the UI. Admin user is created via seed script.

## TestSeries User Registration Flow

1. User fills registration form
2. OTP sent to email
3. User verifies OTP
4. User redirected to login page
5. User logs in with email/password
6. Redirected to dashboard

**Important:** User is NOT created in database until OTP is verified!

## Monitoring

### Vercel Logs
```bash
vercel logs ranku1.vercel.app --follow
```

### MongoDB Atlas
- Check connections tab
- Monitor database performance
- View pendingregistrations collection

## Support

If issues persist:
1. Check Vercel function logs for specific errors
2. Check MongoDB Atlas logs
3. Verify all environment variables are set
4. Try redeploying both backend and frontend

## Quick Fix Summary

If nothing works, try this sequence:
1. ✅ Verify all code changes are committed
2. ✅ Push to GitHub
3. ✅ Wait for Vercel auto-deployment
4. ✅ Verify environment variables in Vercel
5. ✅ Test /health endpoint
6. ✅ Clear browser cache
7. ✅ Test registration flow again