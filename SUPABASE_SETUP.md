# Supabase Integration Setup Guide

This guide will walk you through setting up Supabase for the RivenFi landing page.

## 📋 Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. A Supabase project created

## 🚀 Step-by-Step Setup

### Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - **Organization**: Select or create one
   - **Project Name**: e.g., "rivenfi-landing"
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
4. Click "Create new project" (takes 1-2 minutes)

### Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll see:
   - **Project URL** (e.g., `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)
3. Copy both values

### Step 3: Set Up Environment Variables

**Why `.env.local`?**
- Next.js uses `.env.local` for **local development only** (this file is automatically ignored by git)
- This file should **never be committed** to your repository (it contains secrets)
- For deployment, you'll set environment variables in your hosting platform, not in a file

**Setup Instructions:**

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```

   Or create a new `.env.local` file in your project root.

2. Open `.env.local` and add your actual Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Important**: 
   - ✅ `.env.local` is already in `.gitignore` (won't be committed)
   - ✅ Always use `NEXT_PUBLIC_` prefix for client-side variables in Next.js
   - ✅ Never commit this file to git!

### Step 4: Create Database Tables

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy and paste the entire contents of `supabase-schema.sql`
4. Click "Run" (or press `Cmd/Ctrl + Enter`)
5. You should see success messages for each table and policy created

### Step 5: Verify Tables Were Created

1. Go to **Table Editor** in the Supabase dashboard
2. You should see two tables:
   - `consumers_waitlist`
   - `merchants_waitlist`
3. Click on each table to verify the structure matches:
   - **consumers_waitlist**: `id`, `name`, `email`, `program`, `created_at`
   - **merchants_waitlist**: `id`, `name`, `email`, `company`, `volume`, `created_at`

### Step 6: Test the Integration

1. Restart your development server:
   ```bash
   pnpm dev
   ```

2. Open http://localhost:3000 in your browser

3. Try submitting a form:
   - Fill out the consumer waitlist form
   - Submit it
   - Check your Supabase **Table Editor** → `consumers_waitlist` table
   - You should see the new entry!

## 🔒 Security

The setup uses Row Level Security (RLS) policies that:
- ✅ Allow anyone to **insert** data (for the waitlist forms)
- ✅ Only allow authenticated users to **read** data (you can adjust this if needed)

This means:
- Visitors can submit forms
- Only you (or authenticated users) can view the data in the dashboard

## 🧪 Testing

### Test Consumer Form
1. Navigate to the hero section or consumer section
2. Click "Join the waitlist"
3. Fill in: Name, Email, (optional) Program
4. Submit
5. Check `consumers_waitlist` table in Supabase

### Test Merchant Form
1. Navigate to the merchant section
2. Click "Become a partner"
3. Fill in all fields including transaction volume
4. Submit
5. Check `merchants_waitlist` table in Supabase

## 📊 Viewing Data

### Option 1: Supabase Dashboard
- Go to **Table Editor** in your Supabase dashboard
- Browse and filter entries
- Export data as CSV if needed

### Option 2: SQL Editor
Run queries like:
```sql
-- View all consumers
SELECT * FROM consumers_waitlist ORDER BY created_at DESC;

-- View all merchants
SELECT * FROM merchants_waitlist ORDER BY created_at DESC;

-- Count entries
SELECT COUNT(*) FROM consumers_waitlist;
```

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"
- Make sure `.env.local` exists in the project root
- Verify the variable names start with `NEXT_PUBLIC_`
- Restart your dev server after creating/updating `.env.local`

### Error: "relation does not exist"
- Run the SQL schema in **SQL Editor**
- Verify tables appear in **Table Editor**

### Error: "new row violates row-level security policy"
- Check that RLS policies were created correctly
- Re-run the policy creation SQL if needed

### Form submits but no data appears
- Check browser console for errors
- Verify environment variables are correct
- Check Supabase dashboard → **Logs** for API errors

## 🚀 Production Deployment

**Important**: Environment variables in `.env.local` are for **local development only**. When deploying, you must set them in your hosting platform.

### For Vercel:
1. Go to your Vercel project settings
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable for **Production**, **Preview**, and **Development**:
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: `https://your-project-id.supabase.co`
   - Click "Save"
   
   Repeat for:
   - Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: `your-anon-key-here`

4. **Redeploy** your application (Vercel will use the new environment variables)

### For Other Platforms:

**Netlify:**
- Site Settings → Environment Variables → Add variable

**Railway/Render/Heroku:**
- Project Settings → Environment Variables
- Add the same `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Why not commit `.env.local`?**
- It contains **secrets** (your API keys)
- Different developers/stages may need different values
- Environment variables are set **per-environment** (dev, staging, production)
- Hosting platforms provide secure ways to manage secrets

## 📝 Next Steps

Now that Supabase is integrated, you can:
- View all waitlist submissions in the Supabase dashboard
- Export data for email marketing
- Set up email notifications when new entries are added (Supabase Edge Functions)
- Add admin dashboard to view/manage entries
- Integrate with email services (SendGrid, Mailchimp, etc.)

---

**Need Help?**
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

